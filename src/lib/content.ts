import type { Locale } from "./i18n";

/**
 * Given a content map (key → value) and a locale,
 * returns a getter that resolves the localized value.
 *
 * For "kk" locale: tries "key_kk" first, then falls back to "key".
 * For "ru" locale: uses "key" directly.
 */
export function localizedContent(
  contentMap: Record<string, string>,
  locale: Locale
) {
  return (key: string, fallback: string): string => {
    if (locale === "kk") {
      return contentMap[`${key}_kk`] ?? contentMap[key] ?? fallback;
    }
    return contentMap[key] ?? fallback;
  };
}
