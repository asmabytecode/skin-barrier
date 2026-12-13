function parse(value: string): URL | null {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function matchesWildcard(origin: URL, entry: string): boolean {
  const star = entry.indexOf('*.');
  if (star < 0) return false;
  const protocol = entry.slice(0, star);
  const suffix = entry.slice(star + 1);
  if (!/^https?:\/\/$/.test(protocol)) return false;
  if (!/^\.[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(suffix)) return false;
  return (
    `${origin.protocol}//` === protocol &&
    origin.hostname.endsWith(suffix) &&
    origin.hostname.length > suffix.length
  );
}

export function isOriginAllowed(header: string | null, allowed: readonly string[]): boolean {
  if (header === null || header === '' || header === 'null') return false;
  const origin = parse(header);
  if (!origin || (origin.protocol !== 'https:' && origin.protocol !== 'http:')) return false;
  if (origin.origin !== header) return false;
  return allowed.some((entry) => {
    if (entry === '*') return false;
    if (entry.includes('*')) return matchesWildcard(origin, entry);
    return entry === origin.origin;
  });
}
