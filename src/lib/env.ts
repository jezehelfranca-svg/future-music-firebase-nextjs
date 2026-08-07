/**
 * Environment helpers.
 *
 * `process.env.X ?? fallback` keeps an empty string, because `??` only guards
 * `null`/`undefined`. Every `NEXT_PUBLIC_*` key in `.env.example` ships empty,
 * so a copied `.env.local` would otherwise feed `""` into `new URL()` and into
 * `href` attributes. These helpers treat blank values as "not configured".
 */

export function envValue(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

/**
 * Returns an absolute origin with no trailing slash, falling back when the
 * configured value is blank or not a parseable absolute URL.
 */
export function envUrl(value: string | undefined, fallback: string): string {
  const candidate = envValue(value, fallback);

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return fallback;
    }
    return parsed.origin + parsed.pathname.replace(/\/$/, "");
  } catch {
    return fallback;
  }
}
