export const locales = ["en", "es"] as const;

export type AppLocale = (typeof locales)[number];

export function isAppLocale(value: string | undefined): value is AppLocale {
  return Boolean(value && locales.includes(value as AppLocale));
}

export function getSafeLocale(value: string | undefined): AppLocale {
  return isAppLocale(value) ? value : "en";
}
