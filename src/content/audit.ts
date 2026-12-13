import type { ReviewStatus } from '@/schemas';
import { CONTENT_FILES, SINGLE_RECORD_FILES } from './files';
import { parseContentFiles } from './loader';
import { normalizeName } from './normalizeName';

export type StatusCounts = Record<ReviewStatus, number>;

export type NonVerifiedRecord = { id: string; status: ReviewStatus };

export type FileAudit = {
  file: string;
  counts: StatusCounts;
  total: number;
  nonVerified: NonVerifiedRecord[];
};

export type AuditReport = {
  files: FileAudit[];
  totals: StatusCounts;
  errors: string[];
};

const emptyCounts = (): StatusCounts => ({ placeholder: 0, draft: 0, verified: 0 });

export { normalizeName };

const DENATURED_ALCOHOL_GROUP = 'alcohol_denat';
const FATTY_ALCOHOLS: ReadonlySet<string> = new Set([
  'cetyl alcohol',
  'cetearyl alcohol',
  'stearyl alcohol',
  'behenyl alcohol',
]);

type AnyRecord = { id: string; reviewStatus: ReviewStatus };

function auditRecords(file: string, records: readonly AnyRecord[], errors: string[]): FileAudit {
  const counts = emptyCounts();
  const nonVerified: NonVerifiedRecord[] = [];
  const seen = new Set<string>();
  for (const record of records) {
    counts[record.reviewStatus] += 1;
    if (record.reviewStatus !== 'verified') {
      nonVerified.push({ id: record.id, status: record.reviewStatus });
    }
    if (seen.has(record.id)) errors.push(`${file}: duplicate id "${record.id}"`);
    seen.add(record.id);
  }
  return { file, counts, total: records.length, nonVerified };
}

export function auditContent(raw: Readonly<Record<string, unknown>>): AuditReport {
  const errors: string[] = [];
  const files: FileAudit[] = [];

  const parsed = parseContentFiles(raw);
  if (!parsed.ok) {
    errors.push(`${parsed.error.file}: field "${parsed.error.path}": ${parsed.error.message}`);
  } else {
    const bundle = parsed.value;
    for (const entry of CONTENT_FILES) {
      files.push(auditRecords(entry.file, bundle[entry.key], errors));
    }

    const groupIds = new Set(bundle.ingredientGroups.map((g) => g.id));
    const ingredientIds = new Set(bundle.ingredients.map((i) => i.id));
    for (const ingredient of bundle.ingredients) {
      for (const group of ingredient.groups) {
        if (!groupIds.has(group)) {
          errors.push(`ingredients.json: "${ingredient.id}" refers to unknown group "${group}"`);
        }
      }
      for (const other of ingredient.knownInteractions) {
        if (!ingredientIds.has(other)) {
          errors.push(
            `ingredients.json: "${ingredient.id}" refers to unknown ingredient "${other}"`,
          );
        }
      }
    }
    for (const rule of bundle.compatRules) {
      for (const ref of [rule.a, rule.b]) {
        const known = ref.kind === 'ingredient' ? ingredientIds : groupIds;
        if (!known.has(ref.id)) {
          errors.push(`compat-rules.json: "${rule.id}" refers to unknown ${ref.kind} "${ref.id}"`);
        }
      }
    }

    for (const step of bundle.routineSteps) {
      for (const group of step.lookFor) {
        if (!groupIds.has(group)) {
          errors.push(`routine-steps.json: "${step.id}" refers to unknown group "${group}"`);
        }
      }
    }

    const questionIndex = new Map(bundle.questionnaire.map((q, i) => [q.id, i]));
    for (const [index, question] of bundle.questionnaire.entries()) {
      const optionIds = new Set<string>();
      for (const option of question.options) {
        if (optionIds.has(option.id)) {
          errors.push(`questionnaire.json: "${question.id}" has duplicate option "${option.id}"`);
        }
        optionIds.add(option.id);
      }
      if (question.showIf) {
        const parentIndex = questionIndex.get(question.showIf.questionId);
        const parent = bundle.questionnaire.find((q) => q.id === question.showIf?.questionId);
        if (parentIndex === undefined || parent === undefined) {
          errors.push(
            `questionnaire.json: "${question.id}" is shown by unknown question "${question.showIf.questionId}"`,
          );
        } else {
          if (parentIndex >= index) {
            errors.push(`questionnaire.json: "${question.id}" must come after "${parent.id}"`);
          }
          const parentOptions = new Set(parent.options.map((o) => o.id));
          for (const optionId of [
            ...(question.showIf.anyOf ?? []),
            ...(question.showIf.noneOf ?? []),
          ]) {
            if (!parentOptions.has(optionId)) {
              errors.push(
                `questionnaire.json: "${question.id}" is shown by unknown option "${optionId}" of "${parent.id}"`,
              );
            }
          }
        }
      }
    }

    const owners = new Map<string, string>();
    for (const ingredient of bundle.ingredients) {
      const names = [ingredient.inci, ingredient.nameUk, ...ingredient.aliases];
      for (const name of names) {
        if (name === null) continue;
        const key = normalizeName(name);
        if (key === '') continue;
        const owner = owners.get(key);
        if (owner !== undefined && owner !== ingredient.id) {
          errors.push(
            `ingredients.json: name "${name}" is used by "${owner}" and "${ingredient.id}"`,
          );
        }
        owners.set(key, ingredient.id);
      }
    }
    const groupNames = new Map<string, string>();
    for (const group of bundle.ingredientGroups) {
      if (group.nameUk === null) continue;
      const key = normalizeName(group.nameUk);
      const owner = groupNames.get(key);
      if (owner !== undefined) {
        errors.push(
          `ingredient-groups.json: name "${group.nameUk}" is used by "${owner}" and "${group.id}"`,
        );
      }
      groupNames.set(key, group.id);
    }

    for (const ingredient of bundle.ingredients) {
      if (
        FATTY_ALCOHOLS.has(normalizeName(ingredient.inci)) &&
        ingredient.groups.includes(DENATURED_ALCOHOL_GROUP)
      ) {
        errors.push(
          `ingredients.json: "${ingredient.id}" is a fatty alcohol and must not be in the group "${DENATURED_ALCOHOL_GROUP}"`,
        );
      }
    }
  }

  for (const entry of SINGLE_RECORD_FILES) {
    const result = entry.schema.safeParse(raw[entry.file]);
    if (!result.success) {
      const issue = result.error.issues[0];
      errors.push(
        `${entry.file}: field "${issue ? issue.path.join('.') : ''}": ${issue ? issue.message : 'invalid'}`,
      );
    } else {
      files.push(auditRecords(entry.file, [result.data], errors));
    }
  }

  const totals = emptyCounts();
  for (const file of files) {
    for (const status of ['placeholder', 'draft', 'verified'] as const) {
      totals[status] += file.counts[status];
    }
  }
  return { files, totals, errors };
}

export function hasNonVerified(report: AuditReport): boolean {
  return report.totals.placeholder > 0 || report.totals.draft > 0;
}

export function formatReport(report: AuditReport): string {
  const lines = report.files.map(
    (f) =>
      `${f.file}: placeholder ${f.counts.placeholder}, draft ${f.counts.draft}, verified ${f.counts.verified}`,
  );
  lines.push(
    '',
    `placeholder: ${report.totals.placeholder}, draft: ${report.totals.draft}, verified: ${report.totals.verified}`,
  );
  for (const error of report.errors) lines.push(`ERROR: ${error}`);
  return lines.join('\n');
}
