import { expect, test } from "vitest";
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
