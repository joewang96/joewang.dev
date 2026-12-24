import React from 'react';

const SITE_TITLE = 'Joe Wang | Senior Product Designer';
const SITE_DESCRIPTION =
  "Hi, I'm Joe Wang, a designer with a background as a software engineer, working on agentic automation and workflow integrations at HubSpot.";
const SITE_KEYWORDS =
  'Joe Wang, Joseph Wang, Joseph, Wang, Joe, developer, designer, front end, front-end, interaction design, web design, ux, ux engineer, software engineer, Northeastern, portfolio, product design, product designer';

// React hoists these tags into <head>. Site-wide tags (fonts, favicon) live in index.html.
function SEO({ title, description = SITE_DESCRIPTION, hideTitle = false }) {
  return (
    <>
      <title>{hideTitle ? SITE_TITLE : `${title} | ${SITE_TITLE}`}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={SITE_KEYWORDS} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>
  );
}

export default SEO;
