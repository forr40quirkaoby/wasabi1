export const SITE_URL = "https://wisphosting.xyz";

type Data = Record<string, unknown>;

const jsonLd = (data: Data) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
});

export const organization = () =>
  jsonLd({
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "WispHosting",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        sameAs: ["https://discord.gg/wisphosting"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "WispHosting",
        url: `${SITE_URL}/`,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  });

export const faqData = (items: readonly (readonly [string, string])[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
});

export const serviceData = (name: string, plans: { name: string; price: number; sub: string }[]) => ({
  "@type": "Service",
  name,
  provider: { "@id": `${SITE_URL}/#organization` },
  offers: plans.map((p) => ({
    "@type": "Offer",
    name: p.name,
    description: p.sub,
    price: p.price,
    priceCurrency: "INR",
  })),
});

export const seo = (
  title: string,
  description: string,
  path: string,
  { crumb, data = [] }: { crumb?: string; data?: Data[] } = {},
) => {
  const url = `${SITE_URL}${path}`;
  const breadcrumbs = crumb
    ? [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: crumb, item: url },
          ],
        },
      ]
    : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [...breadcrumbs, ...data].map(jsonLd),
  };
};
