export function addStringOrArrayLabels(
  value: unknown,
  labels: Set<string>
): void {
  if (typeof value === 'string' && value.trim()) {
    labels.add(value.trim());
    return;
  }
  if (!Array.isArray(value)) return;
  value.forEach((item) => {
    if (typeof item === 'string' && item.trim()) labels.add(item.trim());
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function collectLabelsFromRecord(
  record: unknown,
  field: string,
  labels: Set<string>
): void {
  if (!isRecord(record)) return;
  addStringOrArrayLabels(record[field], labels);
}
