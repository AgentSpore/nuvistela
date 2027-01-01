import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/config";

export const landingUrls = Object.fromEntries(
  routing.locales.map((locale) => [
    locale,
    locale === routing.defaultLocale ? SITE_URL + "/" : SITE_URL + "/" + locale,
  ]),
);

export const languages = { ...landingUrls, "x-default": SITE_URL + "/" };
