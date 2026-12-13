export type ServerEnv = {
  readonly apiKey: string | null;
  readonly model: string | null;
  readonly allowedOrigins: readonly string[];
  readonly perHourLimit: number;
  readonly dailyLimit: number;
  readonly modelTimeoutMs: number;
};

export const DEFAULTS = {
  perHourLimit: 10,
  dailyLimit: 200,
  modelTimeoutMs: 15_000,
} as const;

function text(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function positiveInt(value: string | undefined, fallback: number): number {
  const parsed = Number(value?.trim());
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export function readServerEnv(raw: Readonly<Record<string, string | undefined>>): ServerEnv {
  return {
    apiKey: text(raw['ANTHROPIC_API_KEY']),
    model: text(raw['ANTHROPIC_MODEL']),
    allowedOrigins: (raw['ALLOWED_ORIGINS'] ?? '')
      .split(',')
      .map((origin) => origin.trim())
      .filter((origin) => origin !== ''),
    perHourLimit: positiveInt(raw['RATE_LIMIT_PER_HOUR'], DEFAULTS.perHourLimit),
    dailyLimit: positiveInt(raw['DAILY_LIMIT'], DEFAULTS.dailyLimit),
    modelTimeoutMs: positiveInt(raw['MODEL_TIMEOUT_MS'], DEFAULTS.modelTimeoutMs),
  };
}
