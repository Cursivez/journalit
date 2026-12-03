import { currentReleaseSummary } from './compressedData.generated';

export interface ReleaseSummary {
  version: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export function getReleaseSummary(version: string): ReleaseSummary | null {
  return currentReleaseSummary.version === version
    ? currentReleaseSummary
    : null;
}

const WHATS_NEW_URL = 'https://journalit.co/docs/whats-new';

export function buildReleaseNotesUrl(version?: string): string {
  if (!version) return WHATS_NEW_URL;
  return `${WHATS_NEW_URL}#release-${version.replace(/\./g, '')}`;
}
