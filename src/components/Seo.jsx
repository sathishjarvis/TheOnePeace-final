import { Head } from "vite-react-ssg";
import { SITE } from "../lib/seo";

export default function Seo({
  title,
  description,
  canonical,
  robots = "index, follow, max-image-preview:large, max-snippet:-1",
  ogImage,
  preloadImage,
  schema,
}) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content={SITE.name} />
        <meta name="robots" content={robots} />
        {canonical && <link rel="canonical" href={canonical} />}
        {preloadImage && (
          <link rel="preload" as="image" href={preloadImage} fetchPriority="high" />
        )}

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE.name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {canonical && <meta property="og:url" content={canonical} />}
        {ogImage && <meta property="og:image" content={ogImage} />}
        {ogImage && <meta property="og:image:width" content="1200" />}
        {ogImage && <meta property="og:image:height" content="630" />}
        <meta property="og:locale" content="en_IN" />

        <meta name="twitter:card" content={ogImage ? "summary_large_image" : "summary"} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        {ogImage && <meta name="twitter:image" content={ogImage} />}
      </Head>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
    </>
  );
}
