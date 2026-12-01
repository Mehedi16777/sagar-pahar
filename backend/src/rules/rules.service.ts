import { Injectable } from '@nestjs/common';
import { AccessRule, Advisory } from '@prisma/client';
import { addDays, eachDay, isoDay, toDay } from '../common/utils';

export type CheckLevel = 'BLOCK' | 'WARN' | 'INFO';

export interface RuleFinding {
  level: CheckLevel;
  title: string;
  message: string;
  source: string;
  lastVerified: string;
}

export interface RuleReport {
  status: 'OK' | 'WARN' | 'BLOCKED';
  findings: RuleFinding[];
  escortSchedule: string[];
  guideRequired: boolean;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthList = (months: number[]) => months.map((m) => MONTHS[m - 1]).join(', ');

/** `until` ("MM-DD") closes the window part-way through its last month, e.g. "03-15" = until 15 March. */
type RuleParams = { months?: number[]; until?: string; schedule?: string[]; document?: string; visitors?: number };

/** True when a day falls outside a SEASON/OVERNIGHT window. */
function outsideWindow(d: Date, p: RuleParams): boolean {
  if (!p.months) return false;
  const month = d.getUTCMonth() + 1;
  if (!p.months.includes(month)) return true;
  if (p.until) {
    const [m, day] = p.until.split('-').map(Number);
    if (month === m && d.getUTCDate() > day) return true;
  }
  return false;
}

const windowLabel = (p: RuleParams) => {
  const list = monthList(p.months ?? []);
  if (!p.until) return list;
  const [m, day] = p.until.split('-').map(Number);
  return `${list} (until ${day} ${MONTHS[m - 1]})`;
};

/**
 * Deterministic rule engine. Rules and advisories live in the database (with source and
 * last-verified date), so seasons, closures and escort times change without a deploy.
 */
@Injectable()
export class RulesService {
  evaluate(
    rules: AccessRule[],
    advisories: Advisory[],
    start: Date,
    end: Date,
  ): RuleReport {
    const findings: RuleFinding[] = [];
    const escortSchedule: string[] = [];
    let guideRequired = false;

    const days = eachDay(start, end);
    // nights are spent on every day except the last
    const nights = days.slice(0, -1);

    for (const rule of rules.filter((r) => r.active)) {
      const p = (rule.params ?? {}) as RuleParams;
      const base = {
        title: rule.title || rule.kind,
        source: rule.source,
        lastVerified: isoDay(rule.lastVerified),
      };

      switch (rule.kind) {
        case 'SEASON_WINDOW': {
          const bad = days.filter((d) => outsideWindow(d, p));
          if (bad.length) {
            findings.push({
              ...base,
              level: 'BLOCK',
              message: `${rule.description} Your dates include ${isoDay(bad[0])}. Allowed: ${windowLabel(p)}.`,
            });
          } else {
            findings.push({ ...base, level: 'INFO', message: rule.description });
          }
          break;
        }
        case 'OVERNIGHT_WINDOW': {
          if (!nights.length) {
            findings.push({ ...base, level: 'INFO', message: `${rule.description} (Day trip — no overnight stay.)` });
            break;
          }
          const bad = nights.filter((d) => outsideWindow(d, p));
          findings.push(
            bad.length
              ? {
                  ...base,
                  level: 'BLOCK',
                  message: `${rule.description} Overnight stay on ${isoDay(bad[0])} is not allowed — plan a day trip or pick dates in ${windowLabel(p)}.`,
                }
              : { ...base, level: 'INFO', message: rule.description },
          );
          break;
        }
        case 'ESCORT':
          escortSchedule.push(...(p.schedule ?? []));
          findings.push({ ...base, level: 'WARN', message: rule.description });
          break;
        case 'PERMIT':
          findings.push({ ...base, level: 'WARN', message: rule.description });
          break;
        case 'GUIDE_REQUIRED':
          guideRequired = true;
          findings.push({ ...base, level: 'WARN', message: rule.description });
          break;
        default:
          findings.push({ ...base, level: 'INFO', message: rule.description });
      }
    }

    const tripStart = toDay(start);
    const tripEnd = addDays(toDay(end), 1);
    for (const a of advisories.filter((x) => x.active)) {
      const aStart = toDay(a.startDate);
      const aEnd = a.endDate ? addDays(toDay(a.endDate), 1) : null;
      const overlaps = aStart < tripEnd && (!aEnd || aEnd > tripStart);
      if (!overlaps) continue;
      findings.push({
        level: a.type === 'CLOSURE' ? 'BLOCK' : a.type === 'RESTRICTION' ? 'WARN' : 'INFO',
        title: `${a.type === 'CLOSURE' ? 'Closure' : a.type === 'RESTRICTION' ? 'Restriction' : 'Caution'}${a.area ? ` · ${a.area}` : ''}`,
        message: a.message,
        source: a.source,
        lastVerified: isoDay(a.lastVerified),
      });
    }

    const order: Record<CheckLevel, number> = { BLOCK: 0, WARN: 1, INFO: 2 };
    findings.sort((x, y) => order[x.level] - order[y.level]);

    const status = findings.some((f) => f.level === 'BLOCK')
      ? 'BLOCKED'
      : findings.some((f) => f.level === 'WARN')
        ? 'WARN'
        : 'OK';
    return { status, findings, escortSchedule, guideRequired };
  }
}
