export function fillTemplate(template: string, values: Readonly<Record<string, string>>): string {
  return template.replace(
    /\{([A-Za-z][A-Za-z0-9]*)\}/g,
    (whole, key: string) => values[key] ?? whole,
  );
}
