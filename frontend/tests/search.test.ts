import { expect, test, vi } from "vitest";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { SITE_URL } from "../src/lib/config";

test("only translated homepages appear in the sitemap", () => {
  const links = sitemap();
  const urls = ["", "en", "es", "zh-CN"].map((path) => SITE_URL + "/" + path);
  expect(links.map((item) => item.url)).toEqual(urls);
  for (const item of links) {
    expect(item.alternates?.languages?.["x-default"]).toBe(urls[0]);
  }
  expect(robots().sitemap).toBe(SITE_URL + "/sitemap.xml");
});

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
}));

test("the public landing page declares a Yandex verification tag", async () => {
  const { generateMetadata } = await import("../src/app/[locale]/(site)/page");
  const metadata = await generateMetadata({ params: Promise.resolve({ locale: "ru" }) });
  expect(metadata.verification?.yandex).toMatch(/^[a-f0-9]+$/);
  expect(metadata.alternates?.canonical).toBe(SITE_URL + "/");
});
