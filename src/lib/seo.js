export const SITE = {
  url: "https://theonepeace.in/",
  name: "The One Peace Technology",
  title: "Software Company in Pondicherry & Auroville | The One Peace",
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
    title: "Software Development in Pondicherry | The One Peace",
    description: "Explore software, workflow automation and business applications offered by The One Peace Technology. TODO: Add verified Pondicherry project evidence.",
    robots: "noindex, follow",
    page: "software-development-pondicherry",
  },
  {
    path: "/website-development-pondicherry/",
    title: "Website Development in Pondicherry | The One Peace",
    description: "The One Peace Technology builds websites and online stores. Review the current service scope and TODO project details before publication.",
    robots: "noindex, follow",
    page: "website-development-pondicherry",
  },
  {
    path: "/mobile-app-development-pondicherry/",
    title: "Mobile App Development Pondicherry | The One Peace",
    description: "The One Peace Technology develops applications for Android and iOS. TODO: Add verified mobile app examples and screenshots before indexing.",
    robots: "noindex, follow",
    page: "mobile-app-development-pondicherry",
  },
  {
    path: "/desktop-application-development/",
    title: "Desktop App Development | The One Peace Technology",
    description: "The One Peace Technology develops desktop applications for Windows and macOS. TODO: Add verified desktop project details before indexing.",
    robots: "noindex, follow",
    page: "desktop-application-development",
  },
  {
    path: "/software-company-auroville/",
    title: "Software Company Serving Auroville | The One Peace",
    description: "See software and application services offered by The One Peace Technology in Auroville. TODO: Confirm local service details and address.",
    robots: "noindex, follow",
    page: "software-company-auroville",
  },
  {
    path: "/software-company-pondicherry/",
    title: "Software Company in Pondicherry | The One Peace Tech",
    description: "Learn about business software, websites and apps from The One Peace Technology in Pondicherry. TODO: Add verified local project evidence.",
    robots: "noindex, follow",
    page: "software-company-pondicherry",
  },
  {
    path: "/billing-software/",
    title: "Billing Software for Businesses | The One Peace Tech",
    description: "Business OS brings billing, POS, invoicing, expenses, inventory and customer management together. TODO: Add verified product screenshots.",
    robots: "noindex, follow",
    page: "billing-software",
  },
  {
    path: "/crm-whatsapp-solutions/",
    title: "CRM and WhatsApp Solutions | The One Peace Technology",
    description: "Explore CRM lead tracking and WhatsApp campaign capabilities described by The One Peace Technology. TODO: Add verified workflow evidence.",
    robots: "noindex, follow",
    page: "crm-whatsapp-solutions",
  },
  {
    path: "/portfolio/",
    title: "Software Portfolio and Product Work | The One Peace",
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
