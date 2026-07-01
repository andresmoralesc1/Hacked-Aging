const SITE_URL = "https://hacked-aging.vercel.app";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Hacked Aging",
    url: SITE_URL,
    logo: `${SITE_URL}/images/pexels-longevity.jpg`,
    sameAs: [
      "https://youtube.com/@hackedaging",
      "https://twitter.com/hackedaging",
      "https://facebook.com/hackedaging",
    ],
    founder: [
      { "@type": "Person", name: "Andrés Morales", url: "https://linkedin.com/in/andresmoralesc1" },
      { "@type": "Person", name: "Dr. Talia Henkle", url: "https://linkedin.com/in/taliahenkle" },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Hacked Aging",
    url: SITE_URL,
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={query}`,
      "query-input": "required name=query",
    },
  };
}

export function medicalWebPageJsonLd(path: string, title: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: `${SITE_URL}${path}`,
    name: title,
    description,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    lastReviewed: new Date().toISOString().slice(0, 10),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}