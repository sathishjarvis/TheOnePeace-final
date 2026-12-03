export const SITE = {
  url: "https://theonepeace.in/",
  name: "The One Peace Technology",
  title: "Software Company in Pondicherry & Auroville | The One Peace",
  description: "The One Peace Technology builds websites, mobile apps and business software for companies in Pondicherry and Auroville, India. Discuss a project with our team.",
  ogImage: "https://theonepeace.in/og-image.png",
};

export const PUBLIC_ROUTES = [
  {
    path: "/",
    canonical: "https://theonepeace.in/",
  },
];

export const ROUTE_METADATA = {
  "/": {
    title: SITE.title,
    description: SITE.description,
    canonical: "https://theonepeace.in/",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    ogImage: SITE.ogImage,
  },
  "/404": {
    title: "404 Page Not Found | The One Peace Technology Website",
    description: "This page could not be found on The One Peace Technology website. Return to the homepage to explore software, website, app and automation services.",
    robots: "noindex, follow",
  },
};

export function getRouteMetadata(pathname) {
  return ROUTE_METADATA[pathname] ?? {
    title: "404 Page Not Found | The One Peace Technology Website",
    description: "This page could not be found on The One Peace Technology website. Return to the homepage to explore software, website, app and automation services.",
    canonical: "https://theonepeace.in/",
    robots: "noindex, follow",
  };
}

export function buildOrganizationGraph(faqs = []) {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE.url}#organization`,
      name: SITE.name,
      alternateName: ["The One Peace", "TheOnePeace"],
      url: SITE.url,
      logo: "https://theonepeace.in/toplogo.png",
      email: "sathish@theonepeace.in",
      sameAs: [
        "https://linkedin.com/in/sathish-surya",
        "https://www.instagram.com/the_one_peace_tech",
        "https://github.com/sathishjarvis",
      ],
      // TODO: Add a verified postal address only after it is supplied.
      // TODO: Add a verified telephone only after it is supplied.
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE.url}#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}#service`,
      name: SITE.name,
      url: SITE.url,
      image: SITE.ogImage,
      email: "sathish@theonepeace.in",
      areaServed: ["Pondicherry", "Auroville"],
      parentOrganization: { "@id": `${SITE.url}#organization` },
      serviceType: [
        "Custom software development",
        "LMS development",
        "CRM development",
        "HRMS development",
        "n8n workflow automation",
        "AI agent development",
        "Mobile app development",
        "Web development",
      ],
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${SITE.url}#faq`,
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
