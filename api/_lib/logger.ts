export type RequestLogEvent = {
  readonly requestId: string;
  readonly code: string;
  readonly durationMs: number;
  readonly limited: boolean;
};

export interface RequestLogger {
  log(event: RequestLogEvent): void;
}

type Sink = { info: (line: string) => void; warn: (line: string) => void };

export function createConsoleRequestLogger(sink: Sink = console): RequestLogger {
  return {
    log(event) {
      const line = JSON.stringify({
        requestId: event.requestId,
        code: event.code,
        durationMs: event.durationMs,
        limited: event.limited,
      });
      if (event.code === 'OK') sink.info(line);
      else sink.warn(line);
    },
  };
}
