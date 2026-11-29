// sitemap.xml: every page of the site, so search engines can find them all
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const SITE = "https://upi-mdr-simulator.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/scenario",
    "/ask",
    "/method",
  ];
  return paths.map((path) => ({ url: `${SITE}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
