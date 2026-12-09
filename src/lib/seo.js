export const SITE = {
  url: "https://theonepeace.in/",
  name: "The One Peace Technology",
  title: "Software Company in Pondicherry & Auroville | The One Peace Technology",
  description: "Software company in Pondicherry serving Auroville. We build websites, mobile apps, CRM, billing and business software. Discuss your project with our team.",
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
    path: "/404",
    title: "Page not found | The One Peace Technology",
    description: "The page you requested may have moved or no longer exists.",
    robots: "noindex, follow",        // ← the fix
    canonical: null,                  // no canonical for 404
  },
  {
    path: "/software-development-pondicherry/",
    title: "Software Development Company in Pondicherry | The One Peace Technology",
    description: "Custom software development in Pondicherry: business software, automation, LMS, CRM and HRMS. Call +91 99404 47308.",
    indexable: true,
    page: "software-development-pondicherry",
    serviceName: "Software development",
    ogImage: SITE.ogImage,
  },
  {
    path: "/website-development-pondicherry/",
    title: "Website Development in Pondicherry | The One Peace Technology",
    description: "Fast, mobile-friendly websites and online stores for businesses in Pondicherry and Auroville. Book a free call.",
    indexable: true,
    page: "website-development-pondicherry",
    serviceName: "Website development",
    ogImage: SITE.ogImage,
  },
  {
    path: "/mobile-app-development-pondicherry/",
    title: "Mobile App Development Pondicherry | The One Peace Technology",
    description: "Android and iOS app development in Pondicherry. Custom mobile apps for your business. Talk to us on WhatsApp.",
    indexable: true,
    ogImage: SITE.ogImage,
    page: "mobile-app-development-pondicherry",
    serviceName: "Mobile application development",
  },
  {
    path: "/desktop-application-development/",
    title: "Desktop App Development | The One Peace Technology",
    description: "Windows and macOS desktop applications built around your workflow by The One Peace Technology, Pondicherry.",
    indexable: true,
    ogImage: SITE.ogImage,
    page: "desktop-application-development",
    serviceName: "Desktop application development",
  },
  {
    path: "/software-company-auroville/",
    title: "Software Company in Auroville | The One Peace Technology",
    description: "Software company serving Auroville and Pondicherry. Websites, billing software, CRM, HRMS and automation. Call +91 99404 47308.",
    page: "software-company-auroville",
    indexable: true,
    ogImage: SITE.ogImage,
  },
  {
    path: "/software-company-pondicherry/",
    title: "IT & Software Company in Pondicherry | The One Peace Technology",
    description: "Websites, mobile apps and business software for growing companies in Pondicherry. Discuss your project today.",
    indexable: true,
    page: "software-company-pondicherry",
    ogImage: SITE.ogImage,
  },
  {
    path: "/billing-software/",
    title: "Billing Software with POS & Inventory | The One Peace Technology",
    description: "Business OS: billing, POS, invoicing, expenses and inventory in one place. Built in Pondicherry. Call +91 99404 47308.",
    indexable: true,
    page: "billing-software",
    serviceName: "Billing software",
    ogImage: SITE.ogImage,
  },
  {
    path: "/crm-whatsapp-solutions/",
    title: "CRM & WhatsApp Marketing Software | The One Peace Technology",
    description: "Track leads, follow-ups and WhatsApp, email and SMS campaigns in one CRM. Built in Pondicherry. Call +91 99404 47308.",
    indexable: true,
    page: "crm-whatsapp-solutions",
    serviceName: "CRM and WhatsApp solutions",
    ogImage: SITE.ogImage,
  },
  {
    path: "/portfolio/",
    title: "Software Products & Portfolio | The One Peace Technology",
    description: "Business OS, CRM, LMS, HRMS, campaign suite, doctor booking and apps. See live demos.",
    indexable: true,
    page: "portfolio",
    ogImage: SITE.ogImage,
  },
  {
    path: "/contact/",
    title: "Contact The One Peace Technology | Start a Project",
    description: "Contact us in Pondicherry for software, websites or apps. Email sathish@theonepeace.in or WhatsApp +91 99404 47308.",
    indexable: true,
    page: "contact",
    ogImage: SITE.ogImage,
  },
];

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
  indexable: true,
};

export const PUBLIC_ROUTES = ROUTES.filter((route) => route.indexable).map((route) => ROUTE_METADATA[route.path]);

export function getRouteMetadata(pathname) {
  return ROUTE_METADATA[pathname] ?? {
    title: "404 Page Not Found | The One Peace Technology Website",
    description: "This page could not be found on The One Peace Technology website. Return to the homepage to explore software, website, app and automation services.",
    indexable: true,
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
      telephone: "+919940447308",
      address: {
        "@type": "PostalAddress",
        streetAddress: "no:13, bharathi nagar, auroville main road, kottakuppam, vanur, villupuram - 605104",
        addressLocality: "Puducherry",
        addressRegion: "Puducherry",
        postalCode: "605104",
        addressCountry: "IN",
      },
      hasMap: "https://maps.app.goo.gl/kjoE56HoQ5ywa7aP9",
      areaServed: ["Pondicherry", "Puducherry", "Auroville", "pondy"],
      serviceType: [
        "Custom software development",
        "LMS development",
        "CRM development",
        "HRMS development",
        "n8n workflow automation",
        "AI agent development",
        "Mobile app development",
        "Web development",
        "Desktop application development",
        "Billing software development",
        "WhatsApp marketing software",
        "Business software development",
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
