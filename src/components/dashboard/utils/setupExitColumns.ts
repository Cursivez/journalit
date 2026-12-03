const MIN_SETUP_COLUMN_PX = 72;
const NARROW_MIN_SETUP_COLUMN_PX = 54;
export const MAX_SETUP_COLUMNS = 10;
const DEFAULT_SETUP_COLUMNS = 6;
const NAME_LINES = 2;
const HEAD_SHARE = 0.6;
const ELLIPSIS = '…';

type MeasureText = (text: string) => number;

export const setupColumnsFor = (
  room: number | null,
  narrow = false
): number => {
  if (room === null) return DEFAULT_SETUP_COLUMNS;
  const column = narrow ? NARROW_MIN_SETUP_COLUMN_PX : MIN_SETUP_COLUMN_PX;
  return Math.max(1, Math.min(MAX_SETUP_COLUMNS, Math.floor(room / column)));
};

const wrap = (text: string, maxWidth: number, measure: MeasureText) => {
  const lines: string[] = [];
  let current = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const candidate = current ? `${current} ${word}` : word;
    if (measure(candidate) <= maxWidth) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);
    current = word;
    while ([...current].length > 1 && measure(current) > maxWidth) {
      const characters = [...current];
      let fit = 1;
      while (
        fit < characters.length &&
        measure(characters.slice(0, fit + 1).join('')) <= maxWidth
      ) {
        fit += 1;
      }
      lines.push(characters.slice(0, fit).join(''));
      current = characters.slice(fit).join('');
    }
  }
  lines.push(current);
  return lines;
};

const shortened = (characters: readonly string[], kept: number): string => {
  const head = Math.ceil(kept * HEAD_SHARE);
  return `${characters.slice(0, head).join('').trimEnd()}${ELLIPSIS}${characters
    .slice(characters.length - (kept - head))
    .join('')
    .trimStart()}`;
};

export const wrapSetupName = (
  name: string,
  maxWidth: number,
  measure: MeasureText
): string[] => {
  if (!Number.isFinite(maxWidth) || maxWidth <= 0) return [name];
  const whole = wrap(name, maxWidth, measure);
  if (whole.length <= NAME_LINES) return whole;
  const characters = [...name];
  let low = 1;
  let high = characters.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (
      wrap(shortened(characters, middle), maxWidth, measure).length <=
      NAME_LINES
    ) {
      low = middle;
    } else {
      high = middle - 1;
    }
  }
  return wrap(shortened(characters, low), maxWidth, measure).slice(
    0,
    NAME_LINES
  );
};
