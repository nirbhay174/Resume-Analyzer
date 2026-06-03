export function normalizeText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^\w\s.,;:!?@#%&*()\-\/+]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\n+/g, '\n')
    .trim();
}
