import { Link, useNavigate } from "react-router-dom";
import Seo from "../components/Seo";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { LANDING_PAGES } from "../lib/landingPages";
import { EMAIL, WHATSAPP } from "../lib/content";
import { buildBreadcrumbSchema, getRouteMetadata, SITE } from "../lib/seo";

function Breadcrumbs({ label }) {
  return (
    <nav aria-label="Breadcrumb" className="seo-breadcrumbs">
      <ol>
        <li><Link to="/">Home</Link></li>
        <li aria-current="page">{label}</li>
      </ol>
    </nav>
  );
}

function TodoList({ items }) {
  return (
    <aside className="seo-todos" aria-label="Content requiring business verification">
      <h2>Content to verify before indexing</h2>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </aside>
  );
}

export default function SEOPage({ pageKey }) {
  const page = LANDING_PAGES[pageKey];
  const metadata = getRouteMetadata(`/${pageKey}/`);
  const navigate = useNavigate();

  if (!page) return null;
  const schema = buildBreadcrumbSchema(
    metadata.canonical,
    page.h1,
    metadata.serviceName,
    metadata.indexable,
  );

  return (
    <>
      <Seo {...metadata} schema={schema} />
      <div className="app">
        <Navbar active="" onStart={() => navigate("/contact/")} />
        <main className="seo-page">
        <section className="section">
          <div className="container">
            <Breadcrumbs label={page.h1} />
            <p className="kicker">{page.kicker}</p>
            <h1>{page.h1}</h1>
            <p className="seo-intro">{page.intro}</p>
            {pageKey === "contact" && (
              <div className="seo-actions">
                <a className="btn primary" href={`mailto:${EMAIL}`}>Email {EMAIL}</a>
                <a className="btn seo-secondary" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  WhatsApp +91 9940447308
                </a>
              </div>
            )}
          </div>
        </section>

        {page.sections.map((section) => (
          <section className="section seo-section" key={section.heading}>
            <div className="container">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        ))}

        <section className="section seo-related">
          <div className="container">
            <h2>{page.relatedHeading ?? "Related services"}</h2>
            <ul>
              {page.related.map(([to, label]) => (
                <li key={to}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
            <Link className="btn primary" to="/contact/">Discuss a project</Link>
            <p className="seo-site-name">{SITE.name}</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <TodoList items={page.todos} />
          </div>
        </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
