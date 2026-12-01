import { randomBytes } from 'crypto';

export const DAY_MS = 24 * 60 * 60 * 1000;

/** Parse YYYY-MM-DD (or ISO) into a UTC midnight date. */
export function toDay(input: string | Date): Date {
  const d = new Date(input);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

export function addDays(d: Date, n: number): Date {
  return new Date(d.getTime() + n * DAY_MS);
}

export function daysBetween(a: Date, b: Date): number {
  return Math.round((toDay(b).getTime() - toDay(a).getTime()) / DAY_MS);
}

/** Inclusive list of calendar days from start to end. */
export function eachDay(start: Date, end: Date): Date[] {
  const out: Date[] = [];
  for (let d = toDay(start); d <= toDay(end); d = addDays(d, 1)) out.push(d);
  return out;
}

export function isoDay(d: Date): string {
  return toDay(d).toISOString().slice(0, 10);
}

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export function randomCode(prefix: string, length = 6): string {
  const bytes = randomBytes(length);
  let s = '';
  for (let i = 0; i < length; i++) s += ALPHABET[bytes[i] % ALPHABET.length];
  return `${prefix}-${s}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  pages: number;
}

export function paging(page?: number | string, pageSize?: number | string, max = 50) {
  const p = Math.max(1, Number(page) || 1);
  const size = Math.min(max, Math.max(1, Number(pageSize) || 12));
  return { page: p, pageSize: size, skip: (p - 1) * size, take: size };
}

export function pageOf<T>(items: T[], total: number, page: number, pageSize: number): Page<T> {
  return { items, total, page, pageSize, pages: Math.max(1, Math.ceil(total / pageSize)) };
}
