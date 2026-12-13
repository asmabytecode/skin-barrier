import type { Env } from '@/lib/env';

export function createAppConfig(env: Env) {
  return {
    appName: 'Skin Barrier',
    CONTENT_POLICY: env.contentPolicy,
    features: env.features,
    schemaVersion: 1,
  } as const;
}

export type AppConfig = ReturnType<typeof createAppConfig>;
