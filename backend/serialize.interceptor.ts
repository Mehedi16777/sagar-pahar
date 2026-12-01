import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { map } from 'rxjs/operators';

/** Prisma returns money columns as Decimal objects; the API speaks plain numbers. */
function normalize(value: unknown): unknown {
  if (value instanceof Prisma.Decimal) return value.toNumber();
  if (value === null || typeof value !== 'object' || value instanceof Date) return value;
  if (Array.isArray(value)) return value.map(normalize);
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) {
    if (k === 'passwordHash') continue;
    out[k] = normalize(v);
  }
  return out;
}

@Injectable()
export class SerializeInterceptor implements NestInterceptor {
  intercept(_ctx: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(map(normalize));
  }
}
