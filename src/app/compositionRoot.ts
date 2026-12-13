import { createDeviceLabelReader } from '@/lib/ai';
import { systemClock } from '@/lib/clock';
import type { Env } from '@/lib/env';
import { browserImageDeps } from '@/lib/image';
import { createIdbBackend, createPhotoStore } from '@/lib/idb';
import { createCryptoIdGenerator } from '@/lib/ids';
import { createConsoleLogger } from '@/lib/logger';
import type { ContentProvider } from '@/lib/ports';
import type { Services } from '@/lib/services';
import { createLocalStorageAdapter, createMemoryAdapter } from '@/lib/storage';
import { createAppStore, type AppStore } from '@/store';

export function createServices(env: Env, content: ContentProvider): Services {
  return {
    storage: env.freshStart ? createMemoryAdapter() : createLocalStorageAdapter(),
    clock: systemClock,
    ids: createCryptoIdGenerator(),
    logger: createConsoleLogger(env.appEnv === 'development' ? 'debug' : 'warn'),
    content,
    labelReader: createDeviceLabelReader(),
    imageDeps: browserImageDeps,
    photos: createPhotoStore(createIdbBackend()),
    features: { photoScan: env.features.photoScan },
  };
}

export type Composition = { readonly services: Services; readonly store: AppStore };

export function createComposition(env: Env, content: ContentProvider): Composition {
  const services = createServices(env, content);
  return { services, store: createAppStore(services.storage) };
}
