export function logAgentToolFailure(tool: string, error: unknown): void {
  console.error(`Journalit agent tool ${tool} failed:`, error);
}
