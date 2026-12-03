export function isTradesFolderNotePath(path: string): boolean {
  return path.endsWith('.md') && /\/trades\//.test(path);
}

export function isPlanNoteFileName(path: string): boolean {
  return /\/trades\/[^/]*-P\d+\.md$/i.test(path);
}
