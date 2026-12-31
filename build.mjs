import fs from 'node:fs';
import path from 'node:path';
import { SITE, SERVICES, PROJECTS, JOBS } from './src/data.mjs';
import { BLOG_POSTS } from './src/blog-posts.mjs';
import { ICONS } from './src/icons.mjs';

const ROOT = process.cwd();
const TODAY = new Date().toISOString().slice(0, 10);

function writePage(relPath, html) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html.trimStart(), 'utf8');
}

function getPrefix(slug) {
  if (!slug) return '';
  const depth = slug.split('/').filter(Boolean).length;
  return '../'.repeat(depth);
}

function pageUrl(prefix, targetSlug) {
  if (!targetSlug) return prefix ? `${prefix}index.html` : './';
  return `${prefix}${targetSlug}/`;
}

function waLink(msg) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
}

function renderHead({ title, desc, slug, jsonLd = '', ogImage = 'assets/images/hero-steel.jpg', keywords = 'metal fabrication Bangalore, structural steel fabrication Bengaluru, PEB industrial sheds, MS gates, rolling shutters, stainless steel railings, CNC laser cutting, Vegas Corporation' }) {
  const p = getPrefix(slug);
  const canonical = slug ? `${SITE.domain}/${slug}/` : `${SITE.domain}/`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${title}</title>
  <meta name="description" content="${desc.replace(/"/g, '&quot;')}" />
  <meta name="keywords" content="${keywords.replace(/"/g, '&quot;')}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="geo.region" content="IN-KA" />
  <meta name="geo.placename" content="Bengaluru" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:site_name" content="${SITE.name}" />
  <meta property="og:title" content="${title.replace(/"/g, '&quot;')}" />
  <meta property="og:description" content="${desc.replace(/"/g, '&quot;')}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${SITE.domain}/${ogImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title.replace(/"/g, '&quot;')}" />
  <meta name="twitter:description" content="${desc.replace(/"/g, '&quot;')}" />
  <meta name="twitter:image" content="${SITE.domain}/${ogImage}" />
  <meta name="theme-color" content="#0284C7" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${p}assets/css/styles.css" />
  <link rel="icon" type="image/png" href="${p}assets/images/vc-logo.png" />
  ${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}
</head>
<body>`;
}

function renderHeader(slug, activeKey) {
  const p = getPrefix(slug);
  const groups = [
    { key: 'structural', label: 'Heavy Structural & Industrial' },
    { key: 'security', label: 'Doors, Security & Access' },
    { key: 'architectural', label: 'Architectural & Custom Metal' },
  ];

  const megaCols = groups.map((g) => {
    const items = SERVICES.filter((s) => s.group === g.key)
      .map(
        (s) => `
          <a class="mega-link" href="${pageUrl(p, s.slug)}">
            <span class="mega-icon">${ICONS[s.icon]}</span>
            <span>
              <strong>${s.shortTitle}</strong>
              <span>${s.spec}</span>
            </span>
          </a>`
      )
      .join('');
    return `<div><div class="mega-col-title">${g.label}</div>${items}</div>`;
  }).join('');

  const mobileGroups = groups.map((g) => {
    const items = SERVICES.filter((s) => s.group === g.key)
      .map((s) => `<a href="${pageUrl(p, s.slug)}">${s.title}</a>`)
      .join('');
    return `<div class="mobile-services-group"><h4>${g.label}</h4>${items}</div>`;
  }).join('');

  return `
  <div class="top-strip">
    <div class="container top-strip-inner">
      <div class="top-strip-items">
        <a class="contact-pill-badge" href="${waLink('Hi Vegas Corporation, I would like a quick fabrication quote.')}" target="_blank" rel="noopener">${ICONS.whatsapp} Call / WhatsApp: ${SITE.phonePrimary} · Bengaluru, KA</a>
        <a href="mailto:${SITE.email}">${ICONS.mail} ${SITE.email}</a>
      </div>
      <div class="top-strip-items">
        <span>${ICONS.pin} HBR Layout, Bengaluru – 560043</span>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${pageUrl(p, '')}" aria-label="${SITE.name} Home">
        <img class="brand-logo" src="${p}assets/images/vc-logo.png" alt="${SITE.name} Logo" />
        <span class="brand-text">
          <span class="brand-name">VEGAS CORP.</span>
          <span class="brand-tag">${SITE.tagline}</span>
        </span>
      </a>

      <nav class="nav" aria-label="Primary Navigation">
        <a class="nav-link ${activeKey === 'home' ? 'active' : ''}" href="${pageUrl(p, '')}">Home</a>
        <a class="nav-link ${activeKey === 'about' ? 'active' : ''}" href="${pageUrl(p, 'about')}">About</a>
        <div class="nav-item-dropdown">
          <button type="button" class="nav-link nav-dropdown-trigger ${activeKey === 'services' ? 'active' : ''}" aria-expanded="false">
            Services ${ICONS.chevronDown}
          </button>
          <div class="mega-menu" role="menu">
            <div class="mega-grid">${megaCols}</div>
            <div class="mega-footer">
              <span style="font-size:0.88rem;color:var(--ink-secondary)"><strong>12 Specialized Fabrication Services</strong> — engineered &amp; erected across Bengaluru &amp; Karnataka.</span>
              <a class="btn btn-primary btn-sm" href="${pageUrl(p, 'services')}">View All Services ${ICONS.arrowRight}</a>
            </div>
          </div>
        </div>
        <a class="nav-link ${activeKey === 'project' ? 'active' : ''}" href="${pageUrl(p, 'project')}">Projects</a>
        <a class="nav-link ${activeKey === 'blog' ? 'active' : ''}" href="${pageUrl(p, 'blog')}">Guides</a>
        <a class="nav-link ${activeKey === 'contact' ? 'active' : ''}" href="${pageUrl(p, 'contacts-us')}">Contact</a>
      </nav>

      <div class="header-actions">
        <a class="icon-btn hide-sm" href="tel:${SITE.phonePrimaryRaw}" aria-label="Call Vegas Corporation">${ICONS.phone}</a>
        <a class="btn btn-primary btn-sm btn-upper hide-sm" href="${pageUrl(p, 'contacts-us')}">Get a Quote ${ICONS.arrowRight}</a>
        <button class="mobile-toggle" id="mobileOpenBtn" aria-label="Open menu">${ICONS.menu}</button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
    <div class="mobile-backdrop" id="mobileBackdrop"></div>
    <div class="mobile-panel">
      <div class="mobile-panel-head">
        <span class="brand-name">VEGAS CORPORATION</span>
        <button class="mobile-toggle" style="display:inline-flex" id="mobileCloseBtn" aria-label="Close menu">${ICONS.close}</button>
      </div>
      <div class="mobile-nav-list">
        <a href="${pageUrl(p, '')}">Home</a>
        <a href="${pageUrl(p, 'about')}">About Us</a>
        <a href="${pageUrl(p, 'services')}">All Fabrication Services (12)</a>
        <a href="${pageUrl(p, 'project')}">Completed Projects</a>
        <a href="${pageUrl(p, 'blog')}">SEO Guides &amp; Blog</a>
        <a href="${pageUrl(p, 'careers')}">Careers</a>
        <a href="${pageUrl(p, 'contacts-us')}">Contact Us</a>
      </div>
      ${mobileGroups}
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px;padding-top:14px">
        <a class="btn btn-primary" href="${pageUrl(p, 'contacts-us')}">Request Free Quote ${ICONS.arrowRight}</a>
        <a class="btn btn-whatsapp" href="${waLink('Hi Vegas Corporation, I would like to inquire about fabrication services.')}" target="_blank" rel="noopener">${ICONS.whatsapp} WhatsApp Us</a>
      </div>
    </div>
  </div>`;
}

function renderCtaBanner(slug, headline = 'Have a Blueprint or Fabrication Requirement?', sub = 'Speak directly with our engineering team in HBR Layout, Bengaluru for site inspection, CAD detailing, and a transparent quotation.') {
  const p = getPrefix(slug);
  return `
  <section class="section-tight">
    <div class="container">
      <div class="cta-banner reveal">
        <div>
          <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> Free Site Inspection · Bengaluru</span>
          <h2 style="margin-top:16px">${headline}</h2>
          <p>${sub}</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-white btn-lg" href="${pageUrl(p, 'contacts-us')}">Request Free Quote ${ICONS.arrowRight}</a>
          <a class="btn btn-outline-dark btn-lg" href="tel:${SITE.phonePrimaryRaw}">${ICONS.phone} ${SITE.phonePrimary}</a>
        </div>
      </div>
    </div>
  </section>`;
}

function renderFooter(slug) {
  const p = getPrefix(slug);
  const structLinks = SERVICES.filter((s) => s.group === 'structural')
    .map((s) => `<li><a href="${pageUrl(p, s.slug)}">${s.title}</a></li>`).join('');
  const otherLinks = SERVICES.filter((s) => s.group !== 'structural').slice(0, 6)
    .map((s) => `<li><a href="${pageUrl(p, s.slug)}">${s.title}</a></li>`).join('');

  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-brand" href="${pageUrl(p, '')}">
            <span class="footer-brand-badge"><img src="${p}assets/images/vc-logo.png" alt="${SITE.name}" /></span>
            <span class="footer-brand-name">VEGAS CORPORATION</span>
          </a>
          <p class="footer-desc">Engineering and custom metal fabrication specialists in Bengaluru with ${SITE.experience} years of certified structural steel, PEB, and architectural metalwork excellence.</p>
          <div class="footer-socials">
            <a class="social-btn" href="${SITE.socials.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONS.instagram}</a>
            <a class="social-btn" href="${SITE.socials.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICONS.facebook}</a>
            <a class="social-btn" href="${SITE.socials.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>
            <a class="social-btn" href="${SITE.socials.x}" target="_blank" rel="noopener" aria-label="X">${ICONS.x}</a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Company</h4>
          <ul class="footer-links">
            <li><a href="${pageUrl(p, '')}">Home</a></li>
            <li><a href="${pageUrl(p, 'about')}">About Us</a></li>
            <li><a href="${pageUrl(p, 'services')}">All 12 Services</a></li>
            <li><a href="${pageUrl(p, 'project')}">Completed Projects</a></li>
            <li><a href="${pageUrl(p, 'blog')}">Guides &amp; Insights</a></li>
            <li><a href="${pageUrl(p, 'careers')}">Careers</a></li>
            <li><a href="${pageUrl(p, 'contacts-us')}">Contact Us</a></li>
            <li><a href="${SITE.profilePdf}" target="_blank" rel="noopener">Company Profile (PDF)</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Structural &amp; Industrial</h4>
          <ul class="footer-links">
            ${structLinks}
            <li><a href="${pageUrl(p, 'rolling-shutter')}">Rolling Shutters</a></li>
            <li><a href="${pageUrl(p, 'services/fire-escape-staircases')}">Fire Escape Staircases</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Contact Bengaluru Office</h4>
          <ul class="footer-links">
            <li style="color:#d8e7ff;line-height:1.5">${SITE.address}</li>
            <li><a href="tel:${SITE.phonePrimaryRaw}">${SITE.phonePrimary}</a></li>
            <li><a href="tel:${SITE.phoneSecondaryRaw}">${SITE.phoneSecondary}</a></li>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          </ul>
          <div style="margin-top:18px">
            <a class="btn btn-whatsapp btn-sm" href="${waLink('Hi Vegas Corporation, I visited your website and would like to request an estimate.')}" target="_blank" rel="noopener">${ICONS.whatsapp} Chat on WhatsApp</a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span>
        <span>Masters of Structural &amp; Precision Steel · Bengaluru, India</span>
      </div>
    </div>
  </footer>

  <a class="wa-fab" href="${waLink('Hi Vegas Corporation, I would like a quick estimate for a fabrication project.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    ${ICONS.whatsapp}
    <span>Get Quick Quote</span>
  </a>

  <script src="${p}assets/js/main.js"></script>
</body>
</html>`;
}

function renderServiceCard(s, prefix) {
  return `
  <article class="service-card reveal" data-category="${s.category}">
    <a class="service-card-media" href="${pageUrl(prefix, s.slug)}">
      <img src="${prefix}${s.image}" alt="${s.title} by Vegas Corporation Bangalore" decoding="async" />
      <span class="service-tag">${s.badge}</span>
    </a>
    <div class="service-card-body">
      <h3><a href="${pageUrl(prefix, s.slug)}">${s.title}</a></h3>
      <p>${s.shortDesc}</p>
      <div class="service-card-footer">
        <span class="service-spec">${s.spec}</span>
        <a class="link-arrow" href="${pageUrl(prefix, s.slug)}">Explore ${ICONS.arrowRight}</a>
      </div>
    </div>
  </article>`;
}

function renderProjectCard(proj, prefix) {
  const logoHtml = proj.logo
    ? `<span class="project-logo-chip"><img src="${prefix}${proj.logo}" alt="${proj.name} logo" /></span>`
    : '';
  const tagsHtml = proj.tags.map((t) => `<span class="pill-tag">${t}</span>`).join('');
  return `
  <article class="project-card reveal" data-category="${proj.category}">
    <div class="project-media">
      <img src="${prefix}${proj.image}" alt="${proj.name} — Vegas Corporation" decoding="async" />
      ${logoHtml}
    </div>
    <div class="project-body">
      <span class="project-meta">${proj.num} · ${proj.categoryLabel}</span>
      <h3>${proj.name}</h3>
      <p>${proj.desc}</p>
      <div class="project-tags">${tagsHtml}</div>
    </div>
  </article>`;
}

// ==========================================================================
// 1. HOMEPAGE
// ==========================================================================
function buildHome() {
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'GeneralContractor'],
        '@id': `${SITE.domain}/#business`,
        name: SITE.name,
        url: `${SITE.domain}/`,
        logo: `${SITE.domain}/assets/images/vc-logo.png`,
        image: `${SITE.domain}/assets/images/hero-steel.jpg`,
        telephone: SITE.phonePrimaryRaw,
        email: SITE.email,
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'No. 669, 80 Feet Road, 2nd Block HBR Layout',
          addressLocality: 'Bengaluru',
          addressRegion: 'KA',
          postalCode: '560043',
          addressCountry: 'IN',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 13.0358, longitude: 77.6387 },
        openingHoursSpecification: [{
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '19:00',
        }],
        founder: { '@type': 'Person', name: SITE.founder },
        sameAs: Object.values(SITE.socials),
        areaServed: ['HBR Layout', 'Whitefield', 'Hebbal', 'Peenya', 'Hoskote', 'Electronic City', 'Yelahanka', 'Indiranagar', 'Outer Ring Road', 'Bengaluru', 'Karnataka', 'India'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Metal & Structural Steel Fabrication Services',
          itemListElement: SERVICES.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, url: `${SITE.domain}/${s.slug}/` },
          })),
        },
        description: 'Precision custom metal fabrication, structural steel engineering, PEB industrial sheds, MS/SS gates, rolling shutters, railings, facade cladding, and CNC laser cutting in Bengaluru.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.domain}/#website`,
        url: `${SITE.domain}/`,
        name: SITE.name,
        publisher: { '@id': `${SITE.domain}/#business` },
      },
    ],
  });

  const featuredServices = [
    SERVICES[0], // Structural Steel
    SERVICES[1], // PEB
    SERVICES[4], // MS & SS Gates
    SERVICES[5], // Rolling Shutters
    SERVICES[7], // MS & SS Railings
    SERVICES[9], // Facade Cladding
  ].map((s) => renderServiceCard(s, '')).join('');

  const featuredProjects = PROJECTS.slice(0, 3).map((proj) => renderProjectCard(proj, '')).join('');

  const serviceOptions = SERVICES.map((s) => `<option value="${s.shortTitle === 'Structural Steel' ? 'Structural Steel Fabrication' : s.title.split(' & ')[0] === 'PEB' ? 'PEB & Industrial Sheds' : s.title}">${s.title}</option>`).join('');

  const html = `
${renderHead({
  title: 'Vegas Corporation | Precision Structural Steel & Metal Fabrication in Bangalore',
  desc: 'Bengaluru’s trusted partner for structural steel fabrication, PEB industrial sheds, MS/SS gates, rolling shutters, railings, facade cladding, mezzanine floors & CNC laser cutting. 25+ years legacy.',
  slug: '',
  jsonLd,
})}
${renderHeader('', 'home')}

<main>
  <!-- HERO — Crisp Light Architectural Background (Pure White / Cool Mist / Ice Blue) -->
  <section class="hero-light blueprint-grid-light">
    <div class="container">
      <div class="hero-inner">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Bengaluru · Est. 25+ Years of Steel Engineering</span>
          <h1 class="hero-title-light">Heavy-Duty Metal &amp; <span class="hl">Structural Steel</span> in Bengaluru.</h1>
          <p class="hero-lead-light">Custom Structural Steel, PEB Industrial Sheds, Automated Gates, Rolling Shutters, Railings &amp; Precision CNC Fabrication — engineered and erected turnkey.</p>
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg btn-upper" href="contacts-us/">Get a Free Quote ${ICONS.arrowRight}</a>
            <a class="btn btn-outline btn-lg btn-upper" href="tel:${SITE.phonePrimaryRaw}">${ICONS.phone} Call Now: ${SITE.phonePrimary}</a>
          </div>
          <div class="hero-trust-row-light">
            <span class="trust-chip-light">${ICONS.shield} IS 2062 Certified Steel</span>
            <span class="trust-chip-light">${ICONS.clock} On-Schedule Erection</span>
            <span class="trust-chip-light">${ICONS.compass} CAD to Site Turnkey</span>
          </div>
        </div>

        <div class="hero-showcase reveal">
          <div class="hero-showcase-img">
            <img src="assets/images/hero-steel.jpg" alt="Modern structural steel atrium fabricated by Vegas Corporation Bengaluru" />
            <span class="hero-showcase-tag">Brigade · Manipal · The LaLiT</span>
          </div>
          <div class="hero-kpi-strip">
            <div class="hero-kpi-cell"><strong>25<span>+</span></strong><small>Years</small></div>
            <div class="hero-kpi-cell"><strong>500<span>+</span></strong><small>Builds</small></div>
            <div class="hero-kpi-cell"><strong>12</strong><small>Divisions</small></div>
            <div class="hero-kpi-cell"><strong>100<span>%</span></strong><small>IS-Grade</small></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- OVERLAPPING 3-CARD SIGNATURE PILLARS -->
  <section class="overlap-strip">
    <div class="container">
      <div class="pillar-grid">
        <a class="pillar-card" href="services/structural-steel-fabrication/">
          <span class="pillar-icon">${ICONS.duoIBeam}</span>
          <span>
            <h3>Structural Steel &amp; Sheds</h3>
            <p>PEB warehouses, trusses, mezzanine decks &amp; heavy frames.</p>
          </span>
          <span class="pillar-arrow">${ICONS.arrowRight}</span>
        </a>
        <a class="pillar-card" href="ms-gates/">
          <span class="pillar-icon">${ICONS.duoGate}</span>
          <span>
            <h3>Gates, Shutters &amp; Railings</h3>
            <p>Automated sliding gates, rolling shutters &amp; safety stairs.</p>
          </span>
          <span class="pillar-arrow">${ICONS.arrowRight}</span>
        </a>
        <a class="pillar-card" href="services/stainless-steel-fabrication/">
          <span class="pillar-icon">${ICONS.duoLaser}</span>
          <span>
            <h3>SS, Facades &amp; CNC Laser</h3>
            <p>SS 304/316 fabrication, ACP glazing &amp; custom laser cuts.</p>
          </span>
          <span class="pillar-arrow">${ICONS.arrowRight}</span>
        </a>
      </div>
    </div>
  </section>

  <!-- TRUSTED CLIENTS -->
  <section class="clients-bar">
    <div class="container clients-inner">
      <div class="clients-label">Proven Across Landmark Developments</div>
      <div class="clients-logos">
        <div class="client-logo-box"><img src="assets/images/brigade-logo.jpg" alt="Brigade Group" /></div>
        <div class="client-logo-box"><img src="assets/images/manipal-logo.png" alt="Manipal Hospitals" /></div>
        <div class="client-logo-box"><img src="assets/images/lalit-logo.png" alt="The Lalit Ashok Bangalore" /></div>
        <span class="client-text-badge">Industrial Parks</span>
        <span class="client-text-badge">Tech Campuses</span>
      </div>
    </div>
  </section>

  <!-- SERVICES OVERVIEW -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Our Capabilities</span>
          <h2 class="section-title">Fabrication Built for Every Scale.</h2>
          <p class="section-sub">Explore our flagship divisions below — or browse all 12 dedicated fabrication service pages covering heavy structures, automated security, facades, stainless steel, and CNC laser works.</p>
        </div>
        <a class="btn btn-outline" href="services/">View All 12 Services ${ICONS.arrowRight}</a>
      </div>

      <div class="services-grid">
        ${featuredServices}
      </div>

      <!-- QUICK PILLS FOR ADDITIONAL NEW SERVICES -->
      <div class="more-services-strip reveal">
        <span class="more-services-label">More Fabrication Divisions:</span>
        <div class="more-services-pills">
          <a class="pill-tag" href="services/mezzanine-floors/">Mezzanine Floors →</a>
          <a class="pill-tag" href="services/architectural-metalwork/">Architectural Canopies →</a>
          <a class="pill-tag" href="services/stainless-steel-fabrication/">SS 304/316 Fabrication →</a>
          <a class="pill-tag" href="services/cnc-laser-cutting/">CNC Laser Cutting →</a>
          <a class="pill-tag" href="services/scaffolding-mep-supports/">Scaffolding &amp; MEP →</a>
          <a class="pill-tag" href="services/fire-escape-staircases/">Fire Escape Stairs →</a>
        </div>
      </div>
    </div>
  </section>

  <!-- HOW WE BUILD (DARK ARCHITECTURAL BAND) -->
  <section class="section section-dark">
    <div class="container">
      <div class="section-head-center">
        <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> Turnkey Execution Process</span>
        <h2 class="section-title">From Raw Blueprint to Final On-Site Erection.</h2>
        <p class="section-sub">No shortcuts on steel grades, no unmonitored delays — just deliberate engineering managed end-to-end under one roof.</p>
      </div>

      <div class="process-grid">
        <div class="process-card reveal">
          <span class="process-num">01 / ENGINEERING</span>
          <div class="process-icon">${ICONS.compass}</div>
          <h3>Consultation &amp; CAD Modeling</h3>
          <p>Site laser measurements, load calculations, 3D Tekla/AutoCAD shop drawings, and transparent BOQ costing before fabrication starts.</p>
        </div>
        <div class="process-card reveal">
          <span class="process-num">02 / PROTOTYPING</span>
          <div class="process-icon">${ICONS.laser}</div>
          <h3>CNC Laser Cutting</h3>
          <p>High-precision fiber laser cutting and CNC press-brake bending ensure micron-accurate plates, jali screens, and bolted connections.</p>
        </div>
        <div class="process-card reveal">
          <span class="process-num">03 / WORKSHOP</span>
          <div class="process-icon">${ICONS.wrench}</div>
          <h3>Certified Fabrication</h3>
          <p>Skilled MIG/TIG welding, NDT weld inspection, shot blasting, epoxy priming, and architectural powder coating inside our workshop.</p>
        </div>
        <div class="process-card reveal">
          <span class="process-num">04 / DELIVERY</span>
          <div class="process-icon">${ICONS.truck}</div>
          <h3>Structural Erection</h3>
          <p>Coordinated logistics, crane rigging, plumb alignment, bolt torque checks, and clean site handover — strictly on schedule.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- WHY CHOOSE US -->
  <section class="section section-surface">
    <div class="container">
      <div class="section-head-center">
        <span class="eyebrow"><span class="eyebrow-dot"></span> The Vegas Standard</span>
        <h2 class="section-title">Why Developers &amp; Architects Choose Us.</h2>
      </div>
      <div class="features-grid">
        <div class="feature-card reveal">
          <div class="feature-icon">${ICONS.shield}</div>
          <h3>High-Compliance Frameworks</h3>
          <p>Proven execution inside hospitals, 5-star hotels, and commercial towers requiring strict safety codes and minimal disturbance.</p>
        </div>
        <div class="feature-card reveal">
          <div class="feature-icon">${ICONS.warehouse}</div>
          <h3>Large-Span Capability</h3>
          <p>Heavy-duty PEB sheds, trusses, gantry girders, and mezzanine grids engineered for maximum floor area and longevity.</p>
        </div>
        <div class="feature-card reveal">
          <div class="feature-icon">${ICONS.clock}</div>
          <h3>On-Schedule Deployment</h3>
          <p>Off-site prefabrication and disciplined project supervision keep civil and MEP timelines moving without costly bottlenecks.</p>
        </div>
        <div class="feature-card reveal">
          <div class="feature-icon">${ICONS.award}</div>
          <h3>Rigorous Quality Control</h3>
          <p>Prime-grade structural steel, dimensional adherence, non-destructive weld testing, and weather-proof multi-coat finishing.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- PROJECTS SHOWCASE -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Selected Portfolio</span>
          <h2 class="section-title">Landmark Works Across Bengaluru.</h2>
          <p class="section-sub">Trusted by premier healthcare, hospitality, commercial, and industrial developments that demand uncompromising standards.</p>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn btn-outline" href="${SITE.profilePdf}" target="_blank" rel="noopener">${ICONS.download} Company Profile PDF</a>
          <a class="btn btn-primary" href="project/">All Projects ${ICONS.arrowRight}</a>
        </div>
      </div>

      <div class="projects-grid">
        ${featuredProjects}
      </div>
    </div>
  </section>

  <!-- INTERACTIVE ESTIMATE BUILDER -->
  <section class="section section-surface" id="estimate">
    <div class="container">
      <div class="estimator-card reveal">
        <div class="estimator-left">
          <div>
            <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> Instant Budget Guide</span>
            <h2>Estimate Your Fabrication Project in Seconds.</h2>
            <p>Select a service and approximate size for an instant indicative budget range in Bengaluru, then send it directly to our engineers on WhatsApp for a formal quote.</p>
          </div>
          <div class="estimate-readout">
            <div class="estimate-readout-label">Indicative Project Range</div>
            <div class="estimate-range" id="estRange">₹1,15,000 – ₹1,65,000</div>
            <p class="estimate-note" id="estUnit">Indicative range — final quotation provided after free site inspection &amp; drawing review.</p>
          </div>
        </div>

        <form class="estimator-right" id="estimatorForm">
          <h3 style="font-size:1.35rem;margin-bottom:20px">Project Details</h3>
          <div class="form-grid">
            <div class="form-field full">
              <label for="estService">Fabrication Service</label>
              <select id="estService" class="form-control">
                <option value="Structural Steel Fabrication">Structural Steel Fabrication</option>
                <option value="PEB & Industrial Sheds">PEB &amp; Industrial Sheds</option>
                <option value="MS & SS Gates">MS &amp; SS Gates</option>
                <option value="Rolling Shutters">Rolling Shutters</option>
                <option value="MS & SS Railings">MS &amp; SS Railings</option>
                <option value="Mezzanine Floors">Mezzanine Floors</option>
                <option value="Facade Cladding & Glazing">Facade Cladding &amp; Glazing</option>
                <option value="Architectural Canopies">Architectural Canopies</option>
                <option value="Stainless Steel Fabrication">Stainless Steel (SS 304/316)</option>
                <option value="CNC Laser Cutting">CNC Laser Cutting</option>
                <option value="Scaffolding & MEP Supports">Scaffolding &amp; MEP Supports</option>
                <option value="Fire Escape Staircases">Fire Escape Staircases</option>
              </select>
            </div>
            <div class="form-field">
              <label for="estArea">Approx. Area / Qty (sq.ft / rft / kg)</label>
              <input id="estArea" type="number" min="50" step="10" value="1000" class="form-control" required />
            </div>
            <div class="form-field">
              <label for="estFinish">Grade &amp; Finish Tier</label>
              <select id="estFinish" class="form-control">
                <option value="1">Standard Industrial</option>
                <option value="1.22">Premium Architectural / PU Coat</option>
                <option value="1.4">Heavy-Duty / SS 316 / Galvanized</option>
              </select>
            </div>
            <div class="form-field">
              <label for="estName">Your Name</label>
              <input id="estName" type="text" placeholder="e.g. Suresh Kumar" class="form-control" />
            </div>
            <div class="form-field">
              <label for="estPhone">Phone Number</label>
              <input id="estPhone" type="tel" placeholder="+91 98XXX XXXXX" class="form-control" />
            </div>
            <div class="form-field full">
              <label for="estLocation">Project Location</label>
              <input id="estLocation" type="text" placeholder="e.g. Whitefield, Peenya, Hebbal, Bengaluru" class="form-control" />
            </div>
            <div class="form-field full" style="margin-top:6px">
              <button type="submit" class="btn btn-primary btn-lg" style="width:100%">Send Estimate Request on WhatsApp ${ICONS.arrowRight}</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>

  <!-- FOUNDER PREVIEW -->
  <section class="section">
    <div class="container">
      <div class="founder-split">
        <div class="founder-photo-wrap reveal">
          <img src="assets/images/founder.png" alt="${SITE.founder}, Founder & Owner of Vegas Corporation" />
          <div class="founder-badge">
            <strong>${SITE.founder}</strong>
            <span>${SITE.founderTitle} · Vegas Corporation</span>
          </div>
        </div>
        <div class="founder-copy reveal">
          <span class="eyebrow"><span class="eyebrow-dot"></span> From The Workshop Floor</span>
          <div class="quote-mark">“</div>
          <h2>Never install something you wouldn’t stand under yourself.</h2>
          <p>When we started Vegas Corporation over 25 years ago, our focus was simple: treat every weld and cut with uncompromising precision. Over the decades, that foundation grew into structural steel frameworks, PEB warehouses, and landmark hospitality and healthcare works across Bengaluru — still guided by personal ownership on every single build.</p>
          <div class="founder-sign">
            <div>
              <strong>${SITE.founder}</strong>
              <span>Building With Trust · Bengaluru</span>
            </div>
            <a class="btn btn-outline" href="about/">Read Our Story ${ICONS.arrowRight}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  ${renderCtaBanner('')}
</main>
${renderFooter('')}`;
  writePage('index.html', html);
}

// ==========================================================================
// 2. ABOUT PAGE
// ==========================================================================
function buildAbout() {
  const slug = 'about';
  const p = getPrefix(slug);
  const html = `
${renderHead({
  title: 'About Us | Leading Fabrication Contractors in Bangalore | Vegas Corporation',
  desc: 'Over 25 years of structural steel engineering, PEB warehouses, and custom metal fabrication in Bengaluru. Meet Founder Mr. Rashid Munawar and the Vegas Corporation standard.',
  slug,
})}
${renderHeader(slug, 'about')}
<main>
  <section class="page-hero blueprint-grid">
    <div class="container">
      <div class="breadcrumb"><a href="${pageUrl(p, '')}">Home</a> / <span>About Us</span></div>
      <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> Our Legacy · 25+ Years</span>
      <h1 class="section-title" style="font-size:clamp(2.3rem,4.5vw,3.6rem);max-width:860px">Building Bengaluru’s Structural Backbone With Uncompromising Precision.</h1>
      <p class="section-sub" style="max-width:700px">Vegas Corporation invests in prime certified steel, approved welding procedures, and experienced craftsmen — managing every fabrication contract from blueprint to final on-site installation with zero shortcuts.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="founder-split">
        <div class="founder-photo-wrap reveal">
          <img src="${p}assets/images/founder.png" alt="${SITE.founder}, Founder & Owner of Vegas Corporation" />
          <div class="founder-badge">
            <strong>${SITE.founder}</strong>
            <span>${SITE.founderTitle} · Vegas Corporation</span>
          </div>
        </div>
        <div class="founder-copy reveal">
          <span class="eyebrow"><span class="eyebrow-dot"></span> A Note From Our Founder</span>
          <h2>From One Small Project to Landmark Developments.</h2>
          <p>Along the way, I learned what genuinely moves a project forward — and what simply creates activity. Every structure is different, and the best outcomes happen when someone takes complete ownership of it.</p>
          <p>To the developers, architects, and industrial partners who trust us with their vision: we treat it as our own. To the clients we build for: you will never receive work we wouldn’t stake our own reputation upon.</p>
          <p>To our fabricators, site engineers, and erection crews: you are not just a workforce — you are the reason structural standards are upheld. If you have a project you believe in and want a partner who takes real responsibility, bring us your challenge. We’ll start there.</p>
          <div class="founder-sign">
            <div>
              <strong>${SITE.founder}</strong>
              <span>Founder &amp; Owner · Vegas Corporation</span>
            </div>
            <a class="btn btn-primary" href="${pageUrl(p, 'contacts-us')}">Start a Project ${ICONS.arrowRight}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-surface">
    <div class="container">
      <div class="section-head-center">
        <span class="eyebrow"><span class="eyebrow-dot"></span> Our Standards</span>
        <h2 class="section-title">How We Guarantee Quality On Every Weld.</h2>
      </div>
      <div class="features-grid">
        <div class="feature-card reveal"><div class="feature-icon">${ICONS.shield}</div><h3>Prime Certified Materials</h3><p>Mill-certified IS 2062 structural steel, SS 304/316, and approved fasteners with full traceability.</p></div>
        <div class="feature-card reveal"><div class="feature-icon">${ICONS.compass}</div><h3>Precision Detailing</h3><p>AutoCAD &amp; Tekla shop drawings eliminate site rework, ensuring bolt-perfect alignment every time.</p></div>
        <div class="feature-card reveal"><div class="feature-icon">${ICONS.laser}</div><h3>Modern Tooling</h3><p>Fiber laser cutting, CNC bending, MIG/TIG welding rigs, and calibrated coating thickness checks.</p></div>
        <div class="feature-card reveal"><div class="feature-icon">${ICONS.truck}</div><h3>Safe Turnkey Erection</h3><p>PPE-compliant rigging teams trained for live hospital, hotel, commercial, and industrial campuses.</p></div>
      </div>
    </div>
  </section>

  ${renderCtaBanner(slug, 'Download Our Full Company Profile', 'Get a detailed PDF overview of Vegas Corporation’s capabilities, machinery, compliance standards, and completed projects.')}
</main>
${renderFooter(slug)}`;
  writePage('about/index.html', html);
}

// ==========================================================================
// 3. MASTER SERVICES DIRECTORY
// ==========================================================================
function buildServicesIndex() {
  const slug = 'services';
  const p = getPrefix(slug);
  const cards = SERVICES.map((s) => renderServiceCard(s, p)).join('');
  const html = `
${renderHead({
  title: 'Fabrication Services in Bangalore | 12 Specialized Divisions | Vegas Corporation',
  desc: 'Complete metal fabrication services in Bengaluru: structural steel, PEB sheds, mezzanine floors, MS/SS gates, rolling shutters, railings, facade cladding, SS 304/316, CNC laser cutting, scaffolding & fire escape stairs.',
  slug,
})}
${renderHeader(slug, 'services')}
<main>
  <section class="page-hero blueprint-grid">
    <div class="container">
      <div class="breadcrumb"><a href="${pageUrl(p, '')}">Home</a> / <span>Services</span></div>
      <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> 12 Fabrication Service Pages</span>
      <h1 class="section-title" style="font-size:clamp(2.3rem,4.5vw,3.55rem);max-width:860px">End-to-End Steel &amp; Architectural Metal Fabrication.</h1>
      <p class="section-sub" style="max-width:680px">Choose a service below to view systems, technical specifications, material grades, typical applications, and FAQs — all delivered turnkey across Bengaluru.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="filter-bar" data-filter-group="allServicesGrid">
        <button class="filter-btn active" data-filter="all">All Services (12)</button>
        <button class="filter-btn" data-filter="structural">Structural &amp; PEB</button>
        <button class="filter-btn" data-filter="security">Gates, Shutters &amp; Safety</button>
        <button class="filter-btn" data-filter="architectural">Architectural &amp; Facades</button>
        <button class="filter-btn" data-filter="industrial">Industrial &amp; CNC</button>
      </div>
      <div class="services-grid" id="allServicesGrid">
        ${cards}
      </div>
    </div>
  </section>

  ${renderCtaBanner(slug, 'Not Sure Which System Fits Your Site?', 'Share your floor plan, elevation sketch, or photo on WhatsApp — our engineers will recommend the right steel spec and budget.')}
</main>
${renderFooter(slug)}`;
  writePage('services/index.html', html);
}

// ==========================================================================
// 4. ALL 12 INDIVIDUAL SERVICE PAGES
// ==========================================================================
function buildServiceDetailPages() {
  for (const s of SERVICES) {
    const p = getPrefix(s.slug);
    const related = SERVICES.filter((r) => r.slug !== s.slug)
      .sort((a, b) => (a.group === s.group ? -1 : 1) - (b.group === s.group ? -1 : 1))
      .slice(0, 3)
      .map((r) => renderServiceCard(r, p))
      .join('');

    const variantsHtml = s.variants.map((v) => `
      <div class="variant-card reveal">
        <span class="variant-num">SYSTEM ${v.num}</span>
        <h3>${v.name}</h3>
        <p>${v.desc}</p>
        <ul class="check-list">
          ${v.points.map((pt) => `<li>${ICONS.check}<span>${pt}</span></li>`).join('')}
        </ul>
      </div>`).join('');

    const specsHtml = s.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('');

    const faqsHtml = s.faqs.map((f) => `
      <div class="faq-item">
        <button type="button" class="faq-q">${f.q}${ICONS.plus}</button>
        <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
      </div>`).join('');

    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: s.title,
          description: s.metaDesc,
          url: `${SITE.domain}/${s.slug}/`,
          image: `${SITE.domain}/${s.image}`,
          provider: {
            '@type': 'LocalBusiness',
            name: SITE.name,
            url: `${SITE.domain}/`,
            telephone: SITE.phonePrimaryRaw,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'No. 669, 80 Feet Road, 2nd Block HBR Layout',
              addressLocality: 'Bengaluru',
              addressRegion: 'KA',
              postalCode: '560043',
              addressCountry: 'IN',
            },
          },
          areaServed: ['Bengaluru', 'Karnataka'],
        },
        {
          '@type': 'FAQPage',
          mainEntity: s.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.domain}/services/` },
            { '@type': 'ListItem', position: 3, name: s.title, item: `${SITE.domain}/${s.slug}/` },
          ],
        },
      ],
    });

    const html = `
${renderHead({
  title: s.metaTitle,
  desc: s.metaDesc,
  slug: s.slug,
  ogImage: s.image,
  jsonLd,
})}
${renderHeader(s.slug, 'services')}
<main>
  <section class="page-hero blueprint-grid">
    <div class="container">
      <div class="breadcrumb">
        <a href="${pageUrl(p, '')}">Home</a> /
        <a href="${pageUrl(p, 'services')}">Services</a> /
        <span>${s.title}</span>
      </div>
      <div class="service-hero-grid">
        <div>
          <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> ${s.heroTag} · ${s.badge}</span>
          <h1>${s.heroHeadline}</h1>
          <p class="section-sub">${s.heroLead}</p>
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg btn-upper" href="${waLink(`Hi Vegas Corporation, I would like a quote for ${s.title}.`)}" target="_blank" rel="noopener">${ICONS.whatsapp} Get Instant Quote</a>
            <a class="btn btn-outline-dark btn-lg btn-upper" href="tel:${SITE.phonePrimaryRaw}">${ICONS.phone} Call Engineer</a>
          </div>
          <div class="hero-trust-row">
            <span class="trust-chip-dark">${ICONS.shield} Certified Materials</span>
            <span class="trust-chip-dark">${ICONS.compass} Free Site Measurement</span>
            <span class="trust-chip-dark">${ICONS.clock} Timely Installation</span>
          </div>
        </div>
        <div class="service-hero-img">
          <img src="${p}${s.image}" alt="${s.title} — Vegas Corporation Bengaluru" />
        </div>
      </div>
    </div>
  </section>

  <!-- SYSTEMS / VARIANTS -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Available Systems</span>
          <h2 class="section-title">${s.title} Options.</h2>
          <p class="section-sub">Engineered to your exact dimensions, architectural style, load requirements, and budget.</p>
        </div>
      </div>
      <div class="variants-grid">${variantsHtml}</div>
    </div>
  </section>

  <!-- TECHNICAL SPECS -->
  <section class="section section-surface">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Engineering Specifications</span>
          <h2 class="section-title">Material &amp; Build Standards.</h2>
        </div>
        <a class="btn btn-primary" href="${pageUrl(p, 'contacts-us')}">Request Technical BOQ ${ICONS.arrowRight}</a>
      </div>
      <div class="spec-table-wrap reveal">
        <table class="spec-table"><tbody>${specsHtml}</tbody></table>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section">
    <div class="container">
      <div class="section-head-center">
        <span class="eyebrow"><span class="eyebrow-dot"></span> Common Questions</span>
        <h2 class="section-title">${s.shortTitle} FAQs.</h2>
      </div>
      <div class="faq-list">${faqsHtml}</div>
    </div>
  </section>

  <!-- RELATED SERVICES -->
  <section class="section section-surface">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow"><span class="eyebrow-dot"></span> Explore More</span>
          <h2 class="section-title">Related Fabrication Services.</h2>
        </div>
        <a class="btn btn-outline" href="${pageUrl(p, 'services')}">View All 12 Services ${ICONS.arrowRight}</a>
      </div>
      <div class="services-grid">${related}</div>
    </div>
  </section>

  ${renderCtaBanner(s.slug, `Need a Quote for ${s.title}?`, 'Send your approximate dimensions or drawings — our Bengaluru team responds with transparent pricing and realistic delivery timelines.')}
</main>
${renderFooter(s.slug)}`;
    writePage(`${s.slug}/index.html`, html);
  }
}

// ==========================================================================
// 5. PROJECTS PAGE
// ==========================================================================
function buildProjects() {
  const slug = 'project';
  const p = getPrefix(slug);
  const cards = PROJECTS.map((proj) => renderProjectCard(proj, p)).join('');
  const html = `
${renderHead({
  title: 'Fabrication Project Works in Bangalore | Vegas Corporation',
  desc: 'Explore landmark metal fabrication and structural steel projects executed by Vegas Corporation including Brigade Orchards, Manipal Hospital & The Lalit Ashok Bangalore.',
  slug,
})}
${renderHeader(slug, 'project')}
<main>
  <section class="page-hero blueprint-grid">
    <div class="container">
      <div class="breadcrumb"><a href="${pageUrl(p, '')}">Home</a> / <span>Projects</span></div>
      <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> Proven Track Record</span>
      <h1 class="section-title" style="font-size:clamp(2.3rem,4.5vw,3.55rem);max-width:860px">Landmark Builds Across Healthcare, Hospitality &amp; Industry.</h1>
      <p class="section-sub">High-compliance engineering delivered inside active, mission-critical campuses with uncompromising safety and finish quality.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="filter-bar" data-filter-group="projectsFilterGrid">
        <button class="filter-btn active" data-filter="all">All Projects</button>
        <button class="filter-btn" data-filter="commercial">Commercial</button>
        <button class="filter-btn" data-filter="healthcare">Healthcare</button>
        <button class="filter-btn" data-filter="hospitality">Hospitality</button>
        <button class="filter-btn" data-filter="industrial">Industrial &amp; PEB</button>
      </div>
      <div class="projects-grid" id="projectsFilterGrid">${cards}</div>
      <div style="text-align:center;margin-top:44px">
        <a class="btn btn-outline btn-lg" href="${SITE.profilePdf}" target="_blank" rel="noopener">${ICONS.download} Download Full Company Profile (PDF)</a>
      </div>
    </div>
  </section>

  ${renderCtaBanner(slug, 'Want Vegas Corporation on Your Next Tender?', 'Send your drawings or tender BOQ to vegas.corp@gmail.com or connect with our engineering team directly.')}
</main>
${renderFooter(slug)}`;
  writePage('project/index.html', html);
}

// ==========================================================================
// 6. CAREERS PAGE
// ==========================================================================
function buildCareers() {
  const slug = 'careers';
  const p = getPrefix(slug);
  const jobCards = JOBS.map((j) => `
    <div class="job-card reveal">
      <div class="job-meta">
        <span class="pill-tag">${j.type}</span>
        <span class="pill-tag">${j.exp}</span>
        <span class="pill-tag">${j.location}</span>
      </div>
      <h3 style="font-size:1.3rem">${j.title}</h3>
      <p style="font-size:0.95rem;color:var(--ink-secondary);flex:1">${j.desc}</p>
      <div style="margin-top:6px">
        <a class="btn btn-outline btn-sm" href="mailto:${SITE.email}?subject=${encodeURIComponent('Job Application: ' + j.title)}">Apply via Email ${ICONS.arrowRight}</a>
      </div>
    </div>`).join('');

  const html = `
${renderHead({
  title: 'Careers | Join Vegas Corporation Bengaluru',
  desc: 'Build your career in structural steel engineering, CAD/Tekla detailing, precision welding, and site erection at Vegas Corporation, Bengaluru.',
  slug,
})}
${renderHeader(slug, 'careers')}
<main>
  <section class="page-hero blueprint-grid">
    <div class="container">
      <div class="breadcrumb"><a href="${pageUrl(p, '')}">Home</a> / <span>Careers</span></div>
      <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> Build With Us</span>
      <h1 class="section-title" style="font-size:clamp(2.3rem,4.5vw,3.55rem);max-width:820px">Where Craftsmanship Meets Heavy Structural Engineering.</h1>
      <p class="section-sub">We build for precision, durability, and standards. If you take pride in structural execution and engineering craft, explore our open roles in Bengaluru.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="jobs-grid">${jobCards}</div>
      <div style="margin-top:40px;padding:30px;border-radius:22px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap">
        <div>
          <h3 style="font-size:1.25rem">Don’t see your exact role?</h3>
          <p style="color:var(--ink-secondary);margin-top:6px">Send an unsolicited resume to <strong>${SITE.email}</strong> — we’re always glad to meet skilled engineers and fabricators.</p>
        </div>
        <a class="btn btn-primary" href="mailto:${SITE.email}?subject=Unsolicited%20Application%20-%20Vegas%20Corporation">Send Resume ${ICONS.arrowRight}</a>
      </div>
    </div>
  </section>
</main>
${renderFooter(slug)}`;
  writePage('careers/index.html', html);
}

// ==========================================================================
// 7. CONTACT PAGE
// ==========================================================================
function buildContact() {
  const slug = 'contacts-us';
  const p = getPrefix(slug);
  const serviceOptions = SERVICES.map((s) => `<option value="${s.title}">${s.title}</option>`).join('');
  const html = `
${renderHead({
  title: 'Contact Us | Steel Fabrication Services Bangalore | Vegas Corporation',
  desc: 'Contact Vegas Corporation in HBR Layout, Bengaluru for structural steel works, PEB sheds, MS/SS gates, rolling shutters, railings & custom fabrication quotes. Call +91 88842 15999.',
  slug,
})}
${renderHeader(slug, 'contact')}
<main>
  <section class="page-hero blueprint-grid">
    <div class="container">
      <div class="breadcrumb"><a href="${pageUrl(p, '')}">Home</a> / <span>Contact Us</span></div>
      <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> Let’s Talk Steel</span>
      <h1 class="section-title" style="font-size:clamp(2.3rem,4.5vw,3.55rem)">Get a Free Quote &amp; Site Inspection.</h1>
      <p class="section-sub">Reach our HBR Layout office by phone, WhatsApp, or email — our engineering team responds promptly with practical guidance and transparent estimates.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-card reveal">
          <h2 style="font-size:1.55rem">Vegas Corporation Office</h2>
          <p style="margin-top:8px;color:var(--ink-secondary)">Visit our workshop &amp; office or connect directly with our project desk.</p>

          <div class="contact-info-list">
            <div class="contact-info-row">
              <span class="contact-info-icon">${ICONS.pin}</span>
              <div><strong>Visit Us</strong><p>${SITE.address}</p></div>
            </div>
            <div class="contact-info-row">
              <span class="contact-info-icon">${ICONS.phone}</span>
              <div>
                <strong>Call Us</strong>
                <p style="display:flex;flex-direction:column;gap:3px"><a href="tel:${SITE.phonePrimaryRaw}">${SITE.phonePrimary}</a><a href="tel:${SITE.phoneSecondaryRaw}">${SITE.phoneSecondary}</a></p>
              </div>
            </div>
            <div class="contact-info-row">
              <span class="contact-info-icon">${ICONS.mail}</span>
              <div><strong>Email &amp; Tenders</strong><p><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
            </div>
            <div class="contact-info-row">
              <span class="contact-info-icon">${ICONS.clock}</span>
              <div><strong>Working Hours</strong><p>Mon – Sat: 9:00 AM – 7:00 PM IST</p></div>
            </div>
          </div>

          <div style="display:flex;gap:12px;margin-top:24px;flex-wrap:wrap">
            <a class="btn btn-whatsapp" href="${waLink('Hi Vegas Corporation, I would like to discuss a fabrication project.')}" target="_blank" rel="noopener">${ICONS.whatsapp} WhatsApp Now</a>
            <a class="btn btn-outline" href="${SITE.profilePdf}" target="_blank" rel="noopener">${ICONS.download} Company Profile</a>
          </div>
        </div>

        <form class="contact-card reveal" id="contactForm">
          <h2 style="font-size:1.55rem">Send Project Enquiry</h2>
          <p style="margin-top:8px;color:var(--ink-secondary);margin-bottom:22px">Fill in your details below to send your brief straight to our WhatsApp desk for rapid response.</p>
          <div class="form-grid">
            <div class="form-field">
              <label for="cfName">Full Name *</label>
              <input id="cfName" class="form-control" type="text" required placeholder="Your name" />
            </div>
            <div class="form-field">
              <label for="cfPhone">Phone / WhatsApp *</label>
              <input id="cfPhone" class="form-control" type="tel" required placeholder="+91 98XXX XXXXX" />
            </div>
            <div class="form-field">
              <label for="cfEmail">Email Address</label>
              <input id="cfEmail" class="form-control" type="email" placeholder="you@company.com" />
            </div>
            <div class="form-field">
              <label for="cfService">Fabrication Service</label>
              <select id="cfService" class="form-control">
                ${serviceOptions}
                <option value="Custom Fabrication Requirement">Other / Custom Fabrication</option>
              </select>
            </div>
            <div class="form-field full">
              <label for="cfMsg">Project Details / Approx. Dimensions *</label>
              <textarea id="cfMsg" class="form-control" required placeholder="Tell us about your site location, approximate sq.ft or dimensions, and preferred timeline..."></textarea>
            </div>
            <div class="form-field full">
              <button type="submit" class="btn btn-primary btn-lg" style="width:100%">Send Enquiry via WhatsApp ${ICONS.arrowRight}</button>
            </div>
          </div>
        </form>
      </div>

      <div class="map-frame reveal">
        <iframe
          title="Vegas Corporation HBR Layout Bengaluru Location"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=669,+80+Feet+Road,+2nd+Block+HBR+Layout,+Bengaluru+560043&output=embed">
        </iframe>
      </div>
    </div>
  </section>
</main>
${renderFooter(slug)}`;
  writePage('contacts-us/index.html', html);
}

// ==========================================================================
// 7b. SEO BLOG / FABRICATION GUIDES HUB + ARTICLES
// ==========================================================================
function buildBlog() {
  const slug = 'blog';
  const p = getPrefix(slug);
  const cards = BLOG_POSTS.map((post) => `
    <article class="service-card reveal">
      <a class="service-card-media" href="${pageUrl(p, post.slug)}">
        <img src="${p}${post.image}" alt="${post.title}" decoding="async" />
        <span class="service-tag">${post.category}</span>
      </a>
      <div class="service-card-body">
        <span class="project-meta">${post.date} · ${post.readTime}</span>
        <h3><a href="${pageUrl(p, post.slug)}">${post.title}</a></h3>
        <p>${post.excerpt}</p>
        <div class="service-card-footer">
          <span class="service-spec">${post.category}</span>
          <a class="link-arrow" href="${pageUrl(p, post.slug)}">Read Guide ${ICONS.arrowRight}</a>
        </div>
      </div>
    </article>`).join('');

  writePage('blog/index.html', `
${renderHead({
  title: 'Fabrication Guides, Cost Insights & Steel Trends | Vegas Corporation Bengaluru',
  desc: 'Practical guides on PEB shed cost per sq.ft in Bengaluru, MS vs SS 304/316 gates & railings, automatic rolling shutters, IS 800 standards, and CNC laser jali designs.',
  slug,
  keywords: 'fabrication guides Bangalore, PEB cost guide, MS vs SS railing, rolling shutter price Bengaluru, structural steel IS 800',
})}
${renderHeader(slug, 'blog')}
<main>
  <section class="page-hero blueprint-grid">
    <div class="container">
      <div class="breadcrumb"><a href="${pageUrl(p, '')}">Home</a> / <span>Guides &amp; Insights</span></div>
      <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> Engineering Knowledge Hub</span>
      <h1 class="section-title" style="max-width:820px">Bengaluru Fabrication Guides &amp; Industry Insights.</h1>
      <p class="section-sub">Straightforward technical notes, cost factors, steel grade comparisons, and code-compliance checklists from our workshop floor.</p>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="services-grid">${cards}</div>
    </div>
  </section>
  ${renderCtaBanner(slug, 'Need Project-Specific Pricing?', 'Send your site dimensions or drawings to our Bengaluru engineers for an accurate, no-obligation quotation.')}
</main>
${renderFooter(slug)}`);

  for (const post of BLOG_POSTS) {
    const bp = getPrefix(post.slug);
    const relSvc = SERVICES.find((s) => s.slug === post.relatedService) || SERVICES[0];
    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: post.title,
          description: post.metaDesc,
          image: `${SITE.domain}/${post.image}`,
          datePublished: post.date,
          dateModified: TODAY,
          author: { '@type': 'Organization', name: SITE.name },
          publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.domain}/assets/images/vc-logo.png` } },
          mainEntityOfPage: `${SITE.domain}/${post.slug}/`,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE.domain}/blog/` },
            { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE.domain}/${post.slug}/` },
          ],
        },
      ],
    });
    const bodyHtml = post.sections.map((sec) => `
      <div class="variant-card" style="margin-bottom:20px">
        <h2 style="font-size:1.45rem">${sec.h}</h2>
        <p style="font-size:1rem;line-height:1.72">${sec.p}</p>
        ${sec.points ? `<ul class="check-list">${sec.points.map((pt) => `<li>${ICONS.check}<span>${pt}</span></li>`).join('')}</ul>` : ''}
      </div>`).join('');

    writePage(`${post.slug}/index.html`, `
${renderHead({ title: post.metaTitle, desc: post.metaDesc, slug: post.slug, ogImage: post.image, keywords: post.keywords, jsonLd })}
${renderHeader(post.slug, 'blog')}
<main>
  <section class="page-hero blueprint-grid">
    <div class="container">
      <div class="breadcrumb"><a href="${pageUrl(bp, '')}">Home</a> / <a href="${pageUrl(bp, 'blog')}">Guides</a> / <span>${post.category}</span></div>
      <span class="eyebrow eyebrow-dark"><span class="eyebrow-dot"></span> ${post.category} · ${post.date} · ${post.readTime}</span>
      <h1 class="section-title" style="max-width:860px">${post.title}</h1>
      <p class="section-sub" style="max-width:700px">${post.excerpt}</p>
    </div>
  </section>
  <section class="section">
    <div class="container" style="max-width:860px">
      <div class="service-hero-img" style="margin-bottom:32px;border:1px solid var(--border-strong);box-shadow:var(--sh-md)">
        <img src="${bp}${post.image}" alt="${post.title}" decoding="async" />
      </div>
      ${bodyHtml}
      <div class="more-services-strip" style="margin-top:32px">
        <div>
          <span class="project-meta">RELATED SERVICE</span>
          <h3 style="margin-top:4px">${relSvc.title}</h3>
        </div>
        <a class="btn btn-primary btn-sm" href="${pageUrl(bp, relSvc.slug)}">Explore Service ${ICONS.arrowRight}</a>
      </div>
    </div>
  </section>
  ${renderCtaBanner(post.slug, `Planning ${relSvc.shortTitle} in Bengaluru?`, 'Speak directly with Vegas Corporation for certified materials, CAD drawings, and turnkey installation.')}
</main>
${renderFooter(post.slug)}`);
  }
}

// ==========================================================================
// 8. SEO: sitemap.xml, robots.txt, llms.txt, vercel.json
// ==========================================================================
function buildSeoFiles() {
  const urls = [
    { loc: '', priority: '1.0', img: 'assets/images/hero-steel.jpg' },
    { loc: 'about', priority: '0.8', img: 'assets/images/founder.png' },
    { loc: 'services', priority: '0.95', img: 'assets/images/peb-warehouse.jpg' },
    ...SERVICES.map((s) => ({ loc: s.slug, priority: '0.9', img: s.image })),
    { loc: 'project', priority: '0.85', img: 'assets/images/architectural-canopy.jpg' },
    { loc: 'blog', priority: '0.85', img: 'assets/images/peb-warehouse.jpg' },
    ...BLOG_POSTS.map((b) => ({ loc: b.slug, priority: '0.75', img: b.image })),
    { loc: 'careers', priority: '0.6', img: null },
    { loc: 'contacts-us', priority: '0.85', img: null },
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url>
    <loc>${u.loc ? `${SITE.domain}/${u.loc}/` : `${SITE.domain}/`}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${u.priority}</priority>${u.img ? `\n    <image:image><image:loc>${SITE.domain}/${u.img}</image:loc></image:image>` : ''}
  </url>`).join('\n')}
</urlset>
`;
  writePage('sitemap.xml', sitemap);

  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
`;
  writePage('robots.txt', robots);

  const llms = `# Vegas Corporation — Bengaluru Structural Steel & Metal Fabrication

> ${SITE.name} is a structural engineering and precision custom metal fabrication contractor based in HBR Layout, Bengaluru, Karnataka, India, with ${SITE.experience} years of experience.

- Website: ${SITE.domain}/
- Address: ${SITE.address}
- Phone: ${SITE.phonePrimary}, ${SITE.phoneSecondary}
- Email: ${SITE.email}
- Founder: ${SITE.founder} (${SITE.founderTitle})

## Fabrication Services (12 Dedicated Pages)
${SERVICES.map((s) => `- [${s.title}](${SITE.domain}/${s.slug}/): ${s.shortDesc}`).join('\n')}

## Guides & Technical Insights
${BLOG_POSTS.map((b) => `- [${b.title}](${SITE.domain}/${b.slug}/): ${b.excerpt}`).join('\n')}
`;
  writePage('llms.txt', llms);

  const vercel = JSON.stringify({ cleanUrls: true, trailingSlash: true }, null, 2);
  writePage('vercel.json', vercel);
}

// Run full build
buildHome();
buildAbout();
buildServicesIndex();
buildServiceDetailPages();
buildProjects();
buildCareers();
buildContact();
buildBlog();
buildSeoFiles();

console.log(`Built ${7 + SERVICES.length + BLOG_POSTS.length} HTML pages + sitemap.xml + robots.txt + llms.txt + vercel.json!`);
