const BASE_URL = "https://theskypool.pk";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin/",
      ],
    },

    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}