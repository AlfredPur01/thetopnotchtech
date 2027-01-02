import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api", "/us", "/uk", "/ca", "/au", "/nl", "/ng", "/gh", "/za", "/rw"],
      },
    ],
    sitemap: "https://www.thetopnotchtech.com/sitemap.xml",
  };
}
