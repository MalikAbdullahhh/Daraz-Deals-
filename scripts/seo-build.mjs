/**
 * Post-build SEO step for this Vite single-page app.
 *
 * Crawlers and AI answer engines often don't run JavaScript, so for every public route
 * listed in src/seo/site.json this writes a static HTML file (dist/<route>.html, and
 * dist/index.html for "/") with its own title, description, canonical, Open Graph tags,
 * JSON-LD and a readable summary inside #root. React replaces that summary when it mounts.
 * Also writes dist/sitemap.xml. The same JSON feeds the visible FAQ and the client-side meta.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SEO = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/seo/site.json'), 'utf8'));
const DIST = path.join(ROOT, 'dist');
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const today = new Date().toISOString().slice(0, 10);
const OG_IMAGE = `${SEO.site}/og-image.jpg`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const urlFor = (route) => (route === '/' ? `${SEO.site}/` : `${SEO.site}${route}`);

const PERSON = {
  '@type': 'Person',
  '@id': 'https://abdullahmalik.work/#person',
  name: 'Abdullah Malik',
  url: 'https://abdullahmalik.work',
  jobTitle: 'Full-stack and AI developer',
  sameAs: ['https://github.com/MalikAbdullahhh', 'https://www.linkedin.com/in/abdullahmalik7/'],
};
const ORG = {
  '@type': 'Organization',
  '@id': 'https://www.fluxwright.co/#organization',
  name: 'Fluxwright',
  alternateName: ['Flux Wright', 'FluxWright', 'Flux Write'],
  url: 'https://www.fluxwright.co',
  sameAs: [
    'https://www.linkedin.com/company/fluxwright',
    'https://x.com/fluxwright',
    'https://github.com/fluxwright',
    'https://dribbble.com/fluxwright',
  ],
};

function jsonLd(route, page) {
  const url = urlFor(route);
  const graph = [
    PERSON,
    ORG,
    {
      '@type': 'WebSite',
      '@id': `${SEO.site}/#website`,
      url: `${SEO.site}/`,
      name: SEO.name,
      description: SEO.intro,
      inLanguage: 'en',
      author: { '@id': PERSON['@id'] },
      publisher: { '@id': ORG['@id'] },
    },
  ];
  if (route === '/') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${SEO.site}/#app`,
      name: SEO.name,
      url: `${SEO.site}/`,
      description: SEO.intro,
      applicationCategory: 'ShoppingApplication',
      operatingSystem: 'Web',
      featureList: SEO.features,
      image: OG_IMAGE,
      isAccessibleForFree: true,
      author: { '@id': PERSON['@id'] },
      creator: { '@id': PERSON['@id'] },
      publisher: { '@id': ORG['@id'] },
    });
    if (SEO.repo) {
      graph.push({
        '@type': 'SoftwareSourceCode',
        name: SEO.repoName,
        codeRepository: SEO.repo,
        programmingLanguage: SEO.languages,
        targetProduct: { '@id': `${SEO.site}/#app` },
        author: { '@id': PERSON['@id'] },
      });
    }
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SEO.site}/#faq`,
      mainEntity: SEO.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  } else {
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        isPartOf: { '@id': `${SEO.site}/#website` },
        author: { '@id': PERSON['@id'] },
        publisher: { '@id': ORG['@id'] },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SEO.shortName, item: `${SEO.site}/` },
          { '@type': 'ListItem', position: 2, name: page.h1, item: url },
        ],
      },
    );
  }
  const data = { '@context': 'https://schema.org', '@graph': graph };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function head(route, page) {
  const url = urlFor(route);
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta name="author" content="Abdullah Malik" />`,
    `<meta name="theme-color" content="${SEO.themeColor}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SEO.name)}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(SEO.ogAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    jsonLd(route, page),
  ].join('\n    ');
}

const NAV = Object.entries(SEO.pages)
  .map(([r, p]) => `<li><a href="${r}">${esc(p.nav || p.h1)}</a></li>`)
  .join('');

function body(route, page) {
  const parts = [`<h1>${esc(page.h1)}</h1>`, `<p>${esc(page.lead)}</p>`];
  if (route === '/') {
    parts.push(
      `<p>${esc(SEO.intro)}</p>`,
      '<h2>Features</h2>',
      `<ul>${SEO.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`,
      `<h2>${esc(SEO.faqTitle)}</h2>`,
      SEO.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join(''),
    );
  } else {
    parts.push(`<p>${esc(SEO.intro)}</p>`);
  }
  const repo = SEO.repo ? `<li><a href="${SEO.repo}">Source code on GitHub</a></li>` : '';
  parts.push(
    `<nav aria-label="Pages"><ul>${NAV}${repo}</ul></nav>`,
    `<p>${esc(SEO.disclaimer)}</p>`,
    '<p>Built by <a href="https://abdullahmalik.work">Abdullah Malik</a> at <a href="https://www.fluxwright.co">Fluxwright</a>.</p>',
  );
  return `<div class="seo-static">${parts.join('\n')}</div>`;
}

const HEAD_MARK = /<meta name="seo-head" content="1"\s*\/?>/;
const BODY_MARK = '<div id="root">SEO_BODY</div>';
if (!HEAD_MARK.test(template) || !template.includes(BODY_MARK)) {
  throw new Error('dist/index.html is missing the SEO markers (already processed?)');
}

for (const [route, page] of Object.entries(SEO.pages)) {
  const html = template
    .replace(HEAD_MARK, () => head(route, page))
    .replace(BODY_MARK, () => `<div id="root">${body(route, page)}</div>`);
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  fs.mkdirSync(path.dirname(path.join(DIST, file)), { recursive: true });
  fs.writeFileSync(path.join(DIST, file), html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.entries(SEO.pages)
  .map(([r, p]) => `  <url><loc>${urlFor(r)}</loc><lastmod>${today}</lastmod><priority>${p.priority || '0.5'}</priority></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
console.log(`SEO: wrote ${Object.keys(SEO.pages).length} pages + sitemap.xml`);
