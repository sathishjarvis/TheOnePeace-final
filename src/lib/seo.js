export const SITE = {
  url: "https://theonepeace.in/",
  name: "The One Peace Technology",
  title: "Pondicherry Software Company | The One Peace Technology",
  description: "The One Peace Technology builds websites, mobile apps and business software for companies in Pondicherry and Auroville, India. Discuss a project with our team.",
  ogImage: "https://theonepeace.in/og-image.png",
};

export const ROUTES = [
  {
    path: "/",
    title: SITE.title,
    description: SITE.description,
    canonical: "https://theonepeace.in/",
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    ogImage: SITE.ogImage,
    indexable: true,
  },
  {
    path: "/software-development-pondicherry/",
    title: "Pondicherry Software Development | The One Peace Technology",
    description: "Explore software, workflow automation and business applications offered by The One Peace Technology. TODO: Add verified Pondicherry project evidence.",
    robots: "noindex, follow",
    page: "software-development-pondicherry",
    serviceName: "Software development",
  },
  {
    path: "/website-development-pondicherry/",
    title: "Pondicherry Website Development | The One Peace Technology",
    description: "The One Peace Technology builds websites and online stores. Review the current service scope and TODO project details before publication.",
    robots: "noindex, follow",
    page: "website-development-pondicherry",
    serviceName: "Website development",
  },
  {
    path: "/mobile-app-development-pondicherry/",
    title: "Mobile Apps Pondicherry | The One Peace Technology",
    description: "The One Peace Technology develops applications for Android and iOS. TODO: Add verified mobile app examples and screenshots before indexing.",
    robots: "noindex, follow",
    page: "mobile-app-development-pondicherry",
    serviceName: "Mobile application development",
  },
  {
    path: "/desktop-application-development/",
    title: "Desktop App Development | The One Peace Technology",
    description: "The One Peace Technology develops desktop applications for Windows and macOS. TODO: Add verified desktop project details before indexing.",
    robots: "noindex, follow",
    page: "desktop-application-development",
    serviceName: "Desktop application development",
  },
  {
    path: "/software-company-auroville/",
    title: "Auroville Software Company | The One Peace Technology",
    description: "See software and application services offered by The One Peace Technology in Auroville. TODO: Confirm local service details and address.",
    robots: "noindex, follow",
    page: "software-company-auroville",
  },
  {
    path: "/software-company-pondicherry/",
    title: "Pondicherry Software Company | The One Peace Technology",
    description: "Learn about business software, websites and apps from The One Peace Technology in Pondicherry. TODO: Add verified local project evidence.",
    robots: "noindex, follow",
    page: "software-company-pondicherry",
  },
  {
    path: "/billing-software/",
    title: "Business Billing Software | The One Peace Technology",
    description: "Business OS brings billing, POS, invoicing, expenses, inventory and customer management together. TODO: Add verified product screenshots.",
    robots: "noindex, follow",
    page: "billing-software",
    serviceName: "Billing software",
  },
  {
    path: "/crm-whatsapp-solutions/",
    title: "CRM & WhatsApp Software | The One Peace Technology",
    description: "Explore CRM lead tracking and WhatsApp campaign capabilities described by The One Peace Technology. TODO: Add verified workflow evidence.",
    robots: "noindex, follow",
    page: "crm-whatsapp-solutions",
    serviceName: "CRM and WhatsApp solutions",
  },
  {
    path: "/portfolio/",
    title: "Software Portfolio and Products | The One Peace Technology",
    description: "Review software and product descriptions currently listed by The One Peace Technology. TODO: Confirm portfolio permissions and add screenshots.",
    robots: "noindex, follow",
    page: "portfolio",
  },
  {
    path: "/contact/",
    title: "Contact The One Peace Technology | Start a Project",
    description: "Contact The One Peace Technology about software, websites or apps. Email sathish@theonepeace.in or use WhatsApp to start a conversation.",
    robots: "noindex, follow",
    page: "contact",
  },
];

export const PUBLIC_ROUTES = ROUTES.filter((route) => route.indexable);

export const ROUTE_METADATA = Object.fromEntries(
  ROUTES.map((route) => [
    route.path,
    {
      ...route,
      canonical: route.canonical ?? `${SITE.url.replace(/\/$/, "")}${route.path}`,
    },
  ]),
);

ROUTE_METADATA["/404"] = {
    title: "404 Page Not Found | The One Peace Technology Website",
    description: "This page could not be found on The One Peace Technology website. Return to the homepage to explore software, website, app and automation services.",
    robots: "noindex, follow",
};

export function getRouteMetadata(pathname) {
  return ROUTE_METADATA[pathname] ?? {
    title: "404 Page Not Found | The One Peace Technology Website",
    description: "This page could not be found on The One Peace Technology website. Return to the homepage to explore software, website, app and automation services.",
    robots: "noindex, follow",
  };
}

export function buildOrganizationGraph(faqs = [], logoUrl) {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE.url}#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: new URL(logoUrl, SITE.url).href,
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

export function buildBreadcrumbSchema(canonical, pageName, serviceName, indexable) {
  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: SITE.name,
          item: SITE.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: pageName,
          item: canonical,
        },
      ],
    },
  ];

  if (serviceName && indexable) {
    graph.push({
      "@type": "Service",
      name: serviceName,
      url: canonical,
      provider: { "@id": `${SITE.url}#organization` },
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
