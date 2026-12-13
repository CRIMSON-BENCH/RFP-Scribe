import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/signup", "/login", "/dashboard", "/account"],
      },
    ],
    sitemap: "https://www.rfpscribe.com/sitemap.xml",
  };
}
