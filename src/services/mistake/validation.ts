import { isLabelColor } from '../../types/labelColor';
import type { MistakeData, MistakePlanItem, MistakeStatus } from './types';

interface ValidationError {
  field: string;
  message: string;
}

export const MISTAKE_NAME_MAX_LENGTH = 100;

const MISTAKE_STATUSES: readonly MistakeStatus[] = ['active', 'archived'];

export function isMistakeStatus(value: unknown): value is MistakeStatus {
  return (
    typeof value === 'string' &&
    (MISTAKE_STATUSES as readonly string[]).includes(value)
  );
}

export function validateMistakeData(data: MistakeData): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.name?.trim()) {
    errors.push({ field: 'name', message: 'Name is required' });
  }
  if (data.name && data.name.trim().length > MISTAKE_NAME_MAX_LENGTH) {
    errors.push({
      field: 'name',
      message: `Name must be ${MISTAKE_NAME_MAX_LENGTH} characters or fewer`,
    });
  }
  if (data.color && !isLabelColor(data.color)) {
    errors.push({
      field: 'color',
      message: 'Color must be a valid hex color code (for example, #7c3aed)',
    });
  }
  if (data.status && !isMistakeStatus(data.status)) {
    errors.push({
      field: 'status',
      message: 'Status must be active or archived',
    });
  }
  if (data.planItems) {
    data.planItems.forEach((item, index) =>
      errors.push(...validatePlanItem(item, `planItems.${index}`))
    );
  }
  return errors;
}

function validatePlanItem(
  item: MistakePlanItem,
  path: string
): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!item.label?.trim()) {
    errors.push({ field: `${path}.label`, message: 'Plan item is required' });
  }
  if (/\r|\n/.test(item.label ?? '')) {
    errors.push({
      field: `${path}.label`,
      message: 'Plan item must be a single line',
    });
  }
  if (typeof item.done !== 'boolean') {
    errors.push({ field: `${path}.done`, message: 'Done must be a boolean' });
  }
  return errors;
}

export function validateMistakeId(id: string): void {
  if (!id || typeof id !== 'string' || !id.trim()) {
    throw new Error('Mistake ID is required');
  }
}
