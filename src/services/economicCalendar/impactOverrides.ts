import {
  ECONOMIC_CALENDAR_IMPACTS,
  type EconomicCalendarImpact,
  type EconomicCalendarImpactOverride,
} from '../../settings/types';
import type { EconomicCalendarEvent } from './types';

export const MAX_IMPACT_OVERRIDES = 500;

const SOURCE_MAX_LENGTH = 100;
const EVENT_MAX_LENGTH = 200;
const CURRENCY_MAX_LENGTH = 10;

interface ImpactOverrideIdentity {
  source: string;
  event: string;
  currency: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isBoundedText(value: unknown, maxLength: number): value is string {
  return (
    typeof value === 'string' &&
    value.length > 0 &&
    Array.from(value).length <= maxLength
  );
}

export function isImpact(value: unknown): value is EconomicCalendarImpact {
  return (
    typeof value === 'string' &&
    (ECONOMIC_CALENDAR_IMPACTS as readonly string[]).includes(value)
  );
}

export function impactOverrideKey(identity: ImpactOverrideIdentity): string {
  return JSON.stringify([identity.source, identity.event, identity.currency]);
}

function eventOverrideIdentity(
  event: Pick<EconomicCalendarEvent, 'source' | 'name' | 'currency'>
): ImpactOverrideIdentity {
  return { source: event.source, event: event.name, currency: event.currency };
}

export function readImpactOverride(
  value: unknown
): EconomicCalendarImpactOverride | null {
  if (!isRecord(value)) return null;
  if (
    !isBoundedText(value.source, SOURCE_MAX_LENGTH) ||
    !isBoundedText(value.event, EVENT_MAX_LENGTH) ||
    !isBoundedText(value.currency, CURRENCY_MAX_LENGTH) ||
    !isImpact(value.impact)
  ) {
    return null;
  }
  return {
    source: value.source,
    event: value.event,
    currency: value.currency,
    impact: value.impact,
  };
}

export function normalizeImpactOverrides(
  value: unknown
): EconomicCalendarImpactOverride[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const overrides: EconomicCalendarImpactOverride[] = [];
  for (const item of value) {
    const override = readImpactOverride(item);
    if (!override) continue;
    const key = impactOverrideKey(override);
    if (seen.has(key)) continue;
    seen.add(key);
    overrides.push(override);
    if (overrides.length === MAX_IMPACT_OVERRIDES) break;
  }
  return overrides;
}

export function hasRepeatedImpactOverride(
  overrides: readonly EconomicCalendarImpactOverride[]
): boolean {
  return new Set(overrides.map(impactOverrideKey)).size !== overrides.length;
}

export function applyImpactOverrides(
  events: readonly EconomicCalendarEvent[],
  overrides: readonly EconomicCalendarImpactOverride[]
): EconomicCalendarEvent[] {
  const byKey = new Map(
    overrides.map((override) => [impactOverrideKey(override), override.impact])
  );
  return events.map((event) => {
    if (event.eventType === 'holiday') return event;
    const { calendarImpact = event.impact, ...rest } = event;
    const impact = byKey.get(impactOverrideKey(eventOverrideIdentity(event)));
    if (impact === undefined || impact === calendarImpact) {
      return event.calendarImpact === undefined
        ? event
        : { ...rest, impact: calendarImpact };
    }
    return { ...rest, impact, calendarImpact };
  });
}

export function setImpactOverride(
  overrides: readonly EconomicCalendarImpactOverride[],
  event: EconomicCalendarEvent,
  impact: EconomicCalendarImpact
): EconomicCalendarImpactOverride[] {
  const identity = eventOverrideIdentity(event);
  const key = impactOverrideKey(identity);
  const index = overrides.findIndex(
    (override) => impactOverrideKey(override) === key
  );
  const calendarImpact = event.calendarImpact ?? event.impact;
  const next = overrides.filter((_, position) => position !== index);
  if (impact === calendarImpact) return next;
  const override = { ...identity, impact };
  if (index >= 0) {
    next.splice(index, 0, override);
  } else {
    next.push(override);
  }
  return next.slice(-MAX_IMPACT_OVERRIDES);
}
