import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditContent, formatReport, hasNonVerified } from '../../src/content/audit';
import { CONTENT_FILES, SINGLE_RECORD_FILES } from '../../src/content/files';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const contentDir = join(root, 'src', 'content', 'data');
const args = new Set(process.argv.slice(2));

const raw: Record<string, unknown> = {};
for (const { file } of [...CONTENT_FILES, ...SINGLE_RECORD_FILES]) {
  const path = join(contentDir, file);
  if (!existsSync(path)) continue;
  try {
    raw[file] = JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    console.error(`ERROR: ${file} is not valid JSON`);
    process.exit(1);
  }
}

const report = auditContent(raw);
console.log(formatReport(report));

if (report.errors.length > 0) process.exit(1);
if (args.has('--strict') && hasNonVerified(report)) {
  console.error('STRICT: there are records that are not verified');
  process.exit(1);
}
