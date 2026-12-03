import { normalizeEntityKey } from '../noteEntity/entityKey';

export function mistakeMatchKey(name: string): string {
  return normalizeEntityKey(name) || `\u0000${name.trim()}`;
}

export function createMistakeLabelCanonicalizer(
  noteNames: Iterable<string>
): (labels: readonly string[]) => string[] {
  const names = new Map<string, string>();
  for (const name of noteNames) {
    const key = mistakeMatchKey(name);
    if (!names.has(key)) names.set(key, name);
  }
  return (labels) => {
    const resolved = new Map<string, string>();
    for (const raw of labels) {
      const label = raw.trim();
      if (label.length === 0) continue;
      const key = mistakeMatchKey(label);
      if (resolved.has(key)) continue;
      let name = names.get(key);
      if (name === undefined) {
        name = label;
        names.set(key, label);
      }
      resolved.set(key, name);
    }
    return [...resolved.values()];
  };
}
