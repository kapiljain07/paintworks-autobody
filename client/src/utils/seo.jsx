import { Helmet } from "react-helmet-async";

const SITE = "https://paintworksautobody.com.au";

export const Seo = ({
  title,
  description,
  path = "/",
  image = "https://images.unsplash.com/photo-1632823471565-1ecdf5c6da77?auto=format&fit=crop&w=1200&q=80",
  jsonLd,
}) => {
  const url = `${SITE}${path}`;
  const fullTitle = title
    ? `${title} | Paintworks Autobody Shop`
    : "Paintworks Autobody Shop | Auto Body Repair Melbourne";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};
