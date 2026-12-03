const ALIAS_MIN_LENGTH = 3;
export const ALIAS_MAX_LENGTH = 30;

export type AliasProblem = 'length' | 'characters' | 'reserved' | 'taken';

const FORMAT = /^[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*$/;
const LETTER_OR_DIGIT = /[A-Za-z0-9]/;

export function normalizeAlias(raw: string): string {
  const trimmed = raw.trim();
  return trimmed.startsWith('@') ? trimmed.slice(1) : trimmed;
}

export function aliasFormatProblem(alias: string): AliasProblem | null {
  if (alias.length < ALIAS_MIN_LENGTH || alias.length > ALIAS_MAX_LENGTH) {
    return 'length';
  }
  if (!FORMAT.test(alias) || !LETTER_OR_DIGIT.test(alias)) {
    return 'characters';
  }
  return null;
}

export function formatAlias(alias: string): string {
  return `@${alias}`;
}
