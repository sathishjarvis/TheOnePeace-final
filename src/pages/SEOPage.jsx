import { Link, useNavigate } from "react-router-dom";
import Seo from "../components/Seo";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { LANDING_PAGES } from "../lib/landingPages";
import { EMAIL, WHATSAPP, PHONE_DISPLAY } from "../lib/content";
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
  // Visible only in local dev. Never shown to visitors in production.
  if (!import.meta.env.DEV) return null;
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
    metadata.canonical, page.h1, metadata.serviceName, metadata.indexable,
  );
  const isContact = pageKey === "contact";

  return (
    <>
      <Seo {...metadata} schema={schema} />
      <div className="app">
        <Navbar active="" onStart={() => navigate("/contact/")} />
        <main className="seo-page">

          {/* HERO */}
          <section className="seo-hero">
            <div className="container seo-hero__grid">
              <div>
                <Breadcrumbs label={page.h1} />
                <p className="kicker">{page.kicker}</p>
                <h1>{page.h1}</h1>
                <p className="seo-intro">{page.intro}</p>
                <div className="seo-actions">
                  {isContact ? (
                    <>
                      <a className="btn primary" href={`mailto:${EMAIL}`}>Email us</a>
                      <a className="btn seo-secondary" href={WHATSAPP}
                        target="_blank" rel="noopener noreferrer">WhatsApp {PHONE_DISPLAY}</a>
                    </>
                  ) : (
                    <>
                      <Link className="btn primary" to="/contact/">Discuss your project</Link>
                      <a className="btn seo-secondary" href={WHATSAPP}
                        target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                    </>
                  )}
                </div>
              </div>

              {/* Quick jump card: helps long pages */}
              <aside className="seo-toc" aria-label="On this page">
                <p className="seo-toc__title">On this page</p>
                <ol>
                  {page.sections.map((s, i) => (
                    <li key={s.heading}>
                      <a href={`#s-${i}`}>{s.heading}</a>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
          </section>

          {/* CONTENT SECTIONS: numbered cards */}
          <section className="section seo-body">
            <div className="container seo-cards">
              {page.sections.map((section, i) => (
                <article className="seo-card" id={`s-${i}`} key={section.heading}>
                  <span className="seo-card__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </article>
              ))}
            </div>
          </section>

          {page.faqs?.length > 0 && (
            <section className="section seo-faq">
              <div className="container">
                <h2>Frequently asked questions</h2>
                {page.faqs.map(([q, a]) => (
                  <div key={q}><h3>{q}</h3><p>{a}</p></div>
                ))}
              </div>
            </section>
          )}

          {/* RELATED: card grid */}
          <section className="section seo-related">
            <div className="container">
              <h2>{page.relatedHeading ?? "Related services"}</h2>
              <ul className="seo-related__grid">
                {page.related.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className="seo-related__card">
                      <span>{label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* FINAL CTA BAND */}
          {!isContact && (
            <section className="seo-cta">
              <div className="container seo-cta__inner">
                <div>
                  <h2>Have a project in mind?</h2>
                  <p>Tell us what you need. We reply with a clear plan and next steps.</p>
                </div>
                <Link className="btn primary" to="/contact/">Start a conversation</Link>
              </div>
              <p className="seo-site-name">{SITE.name}</p>
            </section>
          )}

          <div className="container"><TodoList items={page.todos} /></div>
        </main>
        <Footer />
      </div>
    </>
  );
}