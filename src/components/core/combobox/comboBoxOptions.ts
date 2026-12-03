export interface ComboBoxSuggestion {
  value: string;
  label: string;
  description?: string;
  detail?: string;
}

export type ComboBoxItem =
  | { kind: 'option'; value: string; label: string }
  | ({ kind: 'suggestion' } & ComboBoxSuggestion)
  | { kind: 'create'; value: string };

export function normalizeComboBoxOptions(
  options: readonly unknown[]
): string[] {
  const values = options.flatMap((option) => {
    if (typeof option === 'string') return option.trim() ? [option] : [];
    if (
      typeof option === 'number' ||
      typeof option === 'boolean' ||
      typeof option === 'bigint'
    )
      return [String(option)];
    return [];
  });
  return [...new Set(values)];
}

export function getComboBoxItems({
  options,
  selected,
  query,
  isMulti,
  allowCreate,
  getOptionLabel,
  suggestions = [],
}: {
  options: readonly string[];
  selected: ReadonlySet<string>;
  query: string;
  isMulti: boolean;
  allowCreate: boolean;
  getOptionLabel: (value: string) => string;
  suggestions?: readonly ComboBoxSuggestion[];
}): ComboBoxItem[] {
  const search = query.trim().toLocaleLowerCase();
  const items: ComboBoxItem[] = [];
  let hasExactMatch = false;
  for (const value of selected) {
    if (
      value.toLocaleLowerCase() === search ||
      getOptionLabel(value).toLocaleLowerCase() === search
    ) {
      hasExactMatch = true;
      break;
    }
  }
  const unlisted = new Map<string, string>();
  for (const value of options) {
    const label = getOptionLabel(value);
    const normalizedLabel = label.toLocaleLowerCase();
    if (normalizedLabel === search || value.toLocaleLowerCase() === search) {
      hasExactMatch = true;
    }
    if (isMulti && selected.has(value)) continue;
    if (normalizedLabel.includes(search))
      items.push({ kind: 'option', value, label });
    else unlisted.set(value.toLocaleLowerCase(), value);
  }
  const known = new Set(options.map((value) => value.toLocaleLowerCase()));
  const librarySuggestions: ComboBoxItem[] = [];
  for (const suggestion of suggestions) {
    const value = suggestion.value.toLocaleLowerCase();
    const ownValue = unlisted.get(value);
    if (ownValue !== undefined) {
      unlisted.delete(value);
      items.push({
        kind: 'option',
        value: ownValue,
        label: getOptionLabel(ownValue),
      });
      continue;
    }
    if (known.has(value)) continue;
    if (value === search) hasExactMatch = true;
    librarySuggestions.push({ kind: 'suggestion', ...suggestion });
  }
  items.push(...librarySuggestions);
  if (allowCreate && search && !hasExactMatch) {
    items.push({ kind: 'create', value: query.trim() });
  }
  return items;
}
