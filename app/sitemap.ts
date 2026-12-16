import { site } from "../data/profile";
export default function sitemap() {
  return site
    ? [{ url: site }, { url: site + "/archive" }, { url: site + "/resume" }]
    : [];
}
