import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

export function readInternalBackendDefine(absWorkingDir = process.cwd()) {
  const configPath = path.join(
    absWorkingDir,
    'scripts/private/internal-backend.json'
  );
  if (!existsSync(configPath)) return 'null';
  const { apiHostname, webOrigin } = JSON.parse(
    readFileSync(configPath, 'utf8')
  );
  return JSON.stringify({ apiHostname, webOrigin });
}
