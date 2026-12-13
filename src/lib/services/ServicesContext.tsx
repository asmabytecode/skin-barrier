import { createContext, useContext, type ReactNode } from 'react';
import type {
  Clock,
  ContentProvider,
  IdGenerator,
  LabelReader,
  Logger,
  PhotoStore,
  StorageAdapter,
} from '../ports';
import type { ImageDeps } from '../image';

export type Services = {
  readonly storage: StorageAdapter;
  readonly clock: Clock;
  readonly ids: IdGenerator;
  readonly logger: Logger;
  readonly content: ContentProvider;
  readonly labelReader: LabelReader;
  readonly imageDeps: ImageDeps;
  readonly photos: PhotoStore;
  readonly features: { readonly photoScan: boolean };
};

const ServicesContext = createContext<Services | null>(null);

type ProviderProps = { services: Services; children: ReactNode };

export function ServicesProvider({ services, children }: ProviderProps) {
  return <ServicesContext.Provider value={services}>{children}</ServicesContext.Provider>;
}

export function useServices(): Services {
  const services = useContext(ServicesContext);
  if (!services) {
    throw new Error('useServices must be used inside <ServicesProvider>');
  }
  return services;
}
