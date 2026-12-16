import { site } from "../data/profile";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site ? site + "/sitemap.xml" : undefined,
  };
}
