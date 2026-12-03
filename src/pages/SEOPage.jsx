import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { LANDING_PAGES } from "../lib/landingPages";
import { EMAIL, WHATSAPP } from "../lib/content";
import { getRouteMetadata, SITE } from "../lib/seo";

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

  if (!page) return null;

  return (
    <>
      <Seo {...metadata} />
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
            <h2>Related pages</h2>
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
    </>
  );
}
