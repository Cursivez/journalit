export function isContextTimeframeOpen(
  key: string,
  nearestKey: string | undefined,
  expandAll: boolean,
  toggledKeys: ReadonlySet<string>
): boolean {
  const openByDefault = expandAll || key === nearestKey;
  return openByDefault !== toggledKeys.has(key);
}
