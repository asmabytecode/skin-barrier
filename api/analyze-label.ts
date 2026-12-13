import { randomUUID, createHash } from 'node:crypto';
import { readServerEnv, type ServerEnv } from './_lib/env.js';
import { createAnalyzeLabelHandler } from './_lib/handler.js';
import { createConsoleRequestLogger } from './_lib/logger.js';
import { createMemoryRateLimiter } from './_lib/rateLimit.js';
import { createAnthropicProvider } from './_lib/visionProvider.js';

const salt = randomUUID();
const hashIp = (ip: string) => createHash('sha256').update(`${salt}:${ip}`).digest('hex');

const handler = createAnalyzeLabelHandler({
  readEnv: () => readServerEnv(process.env),
  createProvider: (env: ServerEnv) =>
    env.apiKey && env.model
      ? createAnthropicProvider({
          apiKey: env.apiKey,
          model: env.model,
          timeoutMs: env.modelTimeoutMs,
        })
      : null,
  limiter: createMemoryRateLimiter({ now: () => Date.now() }),
  hashIp,
  logger: createConsoleRequestLogger(),
  now: () => Date.now(),
  newId: () => randomUUID(),
});

export const POST = handler;
export const GET = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;
