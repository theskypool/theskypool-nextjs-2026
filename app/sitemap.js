const BASE_URL = "https://theskypool.pk";

export default function sitemap() {
  const routes = [
    // Main pages
    {
      url: `${BASE_URL}/`,
      priority: 1.0,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/about`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/blogs`,
      priority: 0.9,
      changeFrequency: "weekly",
    },
    {
      url: `${BASE_URL}/contact-us`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/gallery`,
      priority: 0.7,
      changeFrequency: "monthly",
    },

    // Karachi SEO blog pages
    {
      url: `${BASE_URL}/swimming-pool-construction-karachi`,
      priority: 0.9,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-maintenance-karachi`,
      priority: 0.9,
      changeFrequency: "monthly",
    },

    // Products main page
    {
      url: `${BASE_URL}/swimming-pool-products`,
      priority: 0.9,
      changeFrequency: "weekly",
    },

    // Product categories
    {
      url: `${BASE_URL}/swimming-pool-products/acrylic-fountains`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-products/filters`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-products/heat-pumps`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-products/pool-cleaning-accessories`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-products/pool-ladders`,
      priority: 0.7,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-products/pool-lights`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-products/pool-skimmers`,
      priority: 0.7,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-products/pumps`,
      priority: 0.8,
      changeFrequency: "monthly",
    },

    // Services main page
    {
      url: `${BASE_URL}/swimming-pool-services`,
      priority: 0.9,
      changeFrequency: "monthly",
    },

    // Individual services
    {
      url: `${BASE_URL}/swimming-pool-services/pool-construction`,
      priority: 1.0,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-services/pool-equipment-supply`,
      priority: 0.9,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-services/pool-heating-systems`,
      priority: 0.9,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-services/pool-maintenance`,
      priority: 1.0,
      changeFrequency: "monthly",
    },
    {
      url: `${BASE_URL}/swimming-pool-services/sauna-steam-room-construction`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
  ];

  return routes;
}