// components.js
// Reusable UI layout components for Creative Industries B2B corporate site

(function () {
  const db = window.CreativeData;

  /**
   * Creative Industries official 'ci' logo mark (crisp vectorization of brand mark)
   * paired with bold sans-serif CREATIVE INDUSTRIES wordmark.
   */
  function Logo(variant = "light") {
    const isDark = variant === "dark";
    const titleColor = isDark ? "#FFFFFF" : "#0D6093";
    const subColor = isDark ? "#FF5242" : "#F31703";

    return `
      <span class="ci-logo ${isDark ? "ci-logo--dark" : "ci-logo--light"}">
        <span class="ci-logo-mark-wrap ${isDark ? "ci-logo-mark-wrap--badge" : ""}">
          <img src="logo.svg" alt="Creative Industries logo" class="ci-logo-mark" width="44" height="44">
        </span>
        <span class="ci-logo-text">
          <span class="ci-logo-title" style="color:${titleColor}">CREATIVE</span>
          <span class="ci-logo-sub" style="color:${subColor}">INDUSTRIES</span>
        </span>
      </span>
    `;
  }

  /**
   * Clean, single-row top navigation bar with 5 core links + 1 primary RFQ CTA
   */
  function Navbar(activeRoute = "/") {
    const linksHtml = db.navLinks
      .map(
        (link) => `
        <a href="${link.hash}" class="nav-link ${activeRoute === link.route ? "active" : ""}" data-route="${link.route}">
          ${link.label}
        </a>`
      )
      .join("");

    return `
      <header class="site-header" id="site-header">
        <div class="nav-container">
          <a href="#/" class="logo-anchor" aria-label="Creative Industries Home">
            ${Logo("light")}
          </a>

          <nav class="nav-links" id="nav-links" aria-label="Main Navigation">
            ${linksHtml}
            <a href="#/contact?intent=rfq" class="btn btn-primary nav-cta nav-cta--mobile">
              <i class="fas fa-file-signature" aria-hidden="true"></i> Request a Quote
            </a>
          </nav>

          <div class="nav-right">
            <a href="#/contact?intent=rfq" class="btn btn-primary nav-cta nav-cta--desktop">
              <i class="fas fa-file-signature" aria-hidden="true"></i> Request a Quote
            </a>
            <button type="button" class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="nav-links">
              <i class="fas fa-bars" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  /**
   * Clean, high-trust non-e-commerce corporate footer
   */
  function Footer() {
    const c = db.company;
    const year = new Date().getFullYear();

    return `
      <footer class="site-footer">
        <div class="footer-grid">
          <!-- Brand & Summary -->
          <div class="footer-column footer-column--brand">
            <a href="#/" aria-label="Creative Industries Home">
              ${Logo("dark")}
            </a>
            <p class="footer-about">
              Faridabad-based sheet metal stamping, deep drawing, and custom fabrication partner serving India's leading automotive OEMs and industrial procurement networks.
            </p>
            <div class="footer-badge-row">
              <span class="footer-trust-pill"><i class="fas fa-certificate" aria-hidden="true"></i> ISO 9001 Conformant</span>
              <span class="footer-trust-pill"><i class="fas fa-flag" aria-hidden="true"></i> Made in India</span>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="footer-column">
            <h3>Quick Links</h3>
            <ul class="footer-links">
              <li><a href="#/"><i class="fas fa-angle-right" aria-hidden="true"></i> Home</a></li>
              <li><a href="#/services"><i class="fas fa-angle-right" aria-hidden="true"></i> Services</a></li>
              <li><a href="#/products"><i class="fas fa-angle-right" aria-hidden="true"></i> Products</a></li>
              <li><a href="#/clients"><i class="fas fa-angle-right" aria-hidden="true"></i> Clients</a></li>
              <li><a href="#/about"><i class="fas fa-angle-right" aria-hidden="true"></i> About Us</a></li>
              <li><a href="#/contact"><i class="fas fa-angle-right" aria-hidden="true"></i> Contact Us</a></li>
              <li><a href="#/contact?intent=rfq"><i class="fas fa-angle-right" aria-hidden="true"></i> Request a Quote</a></li>
            </ul>
          </div>

          <!-- Legal & Policies -->
          <div class="footer-column">
            <h3>Policies & Support</h3>
            <ul class="footer-links">
              <li><a href="#/shipping-policy"><i class="fas fa-angle-right" aria-hidden="true"></i> Shipping &amp; Logistics Policy</a></li>
              <li><a href="#/privacy-policy"><i class="fas fa-angle-right" aria-hidden="true"></i> Privacy Policy</a></li>
              <li><a href="#/terms-conditions"><i class="fas fa-angle-right" aria-hidden="true"></i> Terms &amp; B2B Conditions</a></li>
              <li><a href="#/contact?intent=faq"><i class="fas fa-angle-right" aria-hidden="true"></i> Procurement FAQs</a></li>
            </ul>
          </div>

          <!-- Faridabad Works Contact Details -->
          <div class="footer-column">
            <h3>Faridabad Works</h3>
            <ul class="footer-contact-list">
              <li>
                <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
                <span>${c.addressLine1}, ${c.addressLine2}<br>${c.cityStatePin}</span>
              </li>
              <li>
                <i class="fas fa-phone-alt" aria-hidden="true"></i>
                <a href="tel:${c.phoneHref}">${c.phoneDisplay}</a>
              </li>
              <li>
                <i class="fas fa-envelope" aria-hidden="true"></i>
                <a href="mailto:${c.email}">${c.email}</a>
              </li>
              <li>
                <i class="fas fa-clock" aria-hidden="true"></i>
                <span>${c.workingDays}: ${c.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; ${year} ${c.name}. All rights reserved.</span>
          <span class="footer-bottom-meta">
            Precision Sheet Metal Solutions &bull; Faridabad, Haryana, India
          </span>
        </div>
      </footer>
    `;
  }

  /**
   * Reusable section header
   */
  function SectionHeader({ eyebrow = "", title, subtitle = "", align = "center", light = false }) {
    return `
      <div class="section-header section-header--${align} ${light ? "section-header--light" : ""}">
        ${eyebrow ? `<span class="section-eyebrow">${eyebrow}</span>` : ""}
        <h2 class="section-title">${title}</h2>
        ${subtitle ? `<p class="section-subtitle">${subtitle}</p>` : ""}
      </div>
    `;
  }

  /**
   * Reusable animated inner-page hero banner with distinct moving industrial backdrop
   */
  function PageHero({
    eyebrow = "",
    title,
    subtitle = "",
    bgImage = "hero_banner.png",
    currentPage = "",
    motionClass = "motion-services"
  }) {
    return `
      <section class="page-hero">
        <div class="hero-bg-layer ${motionClass}" style="background-image: url('${bgImage}');" aria-hidden="true"></div>
        <div class="hero-grid-accent" aria-hidden="true"></div>
        <div class="hero-light-sweep" aria-hidden="true"></div>
        <div class="hero-particles" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="container page-hero-inner">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <i class="fas fa-chevron-right" aria-hidden="true"></i>
            <span>${currentPage || title}</span>
          </nav>
          ${eyebrow ? `<span class="hero-eyebrow"><i class="fas fa-industry" aria-hidden="true"></i> ${eyebrow}</span>` : ""}
          <h1 class="page-hero-title">${title}</h1>
          ${subtitle ? `<p class="page-hero-subtitle">${subtitle}</p>` : ""}
        </div>
      </section>
    `;
  }

  /**
   * Reusable trust & impact metric card
   */
  function StatCard({ target, suffix = "", label, sublabel = "", icon = "" }) {
    return `
      <div class="stat-card">
        ${icon ? `<div class="stat-card-icon"><i class="fas ${icon}" aria-hidden="true"></i></div>` : ""}
        <div class="stat-number" data-target="${target}" data-suffix="${suffix}">${target}${suffix}</div>
        <div class="stat-label">${label}</div>
        ${sublabel ? `<div class="stat-sublabel">${sublabel}</div>` : ""}
      </div>
    `;
  }

  /**
   * High-contrast navy/red B2B closing CTA band (footer lead-in)
   */
  function CTASection({
    eyebrow = "24-Hour RFQ Turnaround",
    title = "Ready to Discuss Your Next Sheet Metal Requirement?",
    subtitle = "Send your engineering drawings, volume schedules, or vendor onboarding brief directly to our Faridabad desk for a clear quotation within 24 hours.",
    primaryText = "Request a Quote",
    primaryHref = "#/contact?intent=rfq",
    secondaryText = "Call +91 96505 77466",
    secondaryHref = "tel:+919650577466",
    secondaryIsExternal = true
  } = {}) {
    return `
      <section class="cta-band">
        <div class="cta-band-pattern" aria-hidden="true"></div>
        <div class="container cta-band-inner">
          <div class="cta-band-copy">
            <span class="cta-eyebrow">${eyebrow}</span>
            <h2 class="cta-title">${title}</h2>
            <p class="cta-subtitle">${subtitle}</p>
          </div>
          <div class="cta-band-actions">
            <a href="${primaryHref}" class="btn btn-primary btn-lg">
              <i class="fas fa-file-signature" aria-hidden="true"></i> ${primaryText}
            </a>
            <a href="${secondaryHref}" class="btn btn-secondary btn-lg" ${secondaryIsExternal ? "" : ""}>
              <i class="fas ${secondaryIsExternal ? "fa-phone-alt" : "fa-arrow-right"}" aria-hidden="true"></i> ${secondaryText}
            </a>
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Crisp vector/typographic corporate partner logo marks so logos always
   * render razor-sharp at every DPI with zero broken external image links.
   */
  function ClientLogoMark(clientId, size = "md") {
    const cls = `partner-mark partner-mark--${size}`;
    switch (clientId) {
      case "moglix":
        return `
          <div class="${cls}" aria-label="Moglix">
            <svg viewBox="0 0 180 48" width="160" height="44" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Moglix logo">
              <rect x="6" y="10" width="28" height="28" rx="6" fill="#D62828"/>
              <path d="M13 31V17h3.6l3.4 6.6 3.4-6.6H27v14h-3.2v-8.4L20 29.8l-3.8-7.2V31H13z" fill="#FFFFFF"/>
              <text x="44" y="32" font-family="Outfit, Inter, sans-serif" font-weight="800" font-size="26" letter-spacing="-0.5" fill="#1E293B">moglix</text>
            </svg>
          </div>
        `;
      case "hero-motocorp":
        return `
          <div class="${cls}" aria-label="Hero MotoCorp (Faridabad)">
            <svg viewBox="0 0 210 52" width="185" height="46" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hero MotoCorp logo">
              <polygon points="8,8 21,8 21,44 8,36" fill="#D62828"/>
              <polygon points="24,18 36,12 36,36 24,44" fill="#1E293B"/>
              <text x="48" y="29" font-family="Outfit, Inter, sans-serif" font-weight="800" font-size="23" letter-spacing="0.4" fill="#1E293B">HERO</text>
              <text x="48" y="42" font-family="Inter, sans-serif" font-weight="600" font-size="9.5" letter-spacing="1.4" fill="#64748B">MOTOCORP • FARIDABAD</text>
            </svg>
          </div>
        `;
      case "maruti-suzuki":
        return `
          <div class="${cls}" aria-label="Maruti Suzuki">
            <svg viewBox="0 0 220 52" width="196" height="46" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Maruti Suzuki logo">
              <path d="M12 19L30 9L38 14.5L23 23L38 32L20 42L12 36.5L27 28L12 19Z" fill="#0B3D91"/>
              <path d="M23 23L38 14.5L38 19.5L27 26L23 23Z" fill="#D62828"/>
              <text x="48" y="25" font-family="Outfit, Inter, sans-serif" font-weight="800" font-size="16" letter-spacing="1.2" fill="#0B3D91">MARUTI</text>
              <text x="48" y="41" font-family="Outfit, Inter, sans-serif" font-weight="700" font-size="14" letter-spacing="1.8" fill="#1E293B">SUZUKI</text>
            </svg>
          </div>
        `;
      case "mahindra":
        return `
          <div class="${cls}" aria-label="Mahindra & Mahindra">
            <svg viewBox="0 0 220 52" width="196" height="46" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mahindra & Mahindra logo">
              <path d="M8 38V14h4.5l7.5 11.5L27.5 14H32v24h-4.5V22l-7.5 11-7.5-11v16H8z" fill="#D62828"/>
              <text x="44" y="28" font-family="Outfit, Inter, sans-serif" font-weight="800" font-size="19" letter-spacing="0.2" fill="#1E293B">Mahindra</text>
              <text x="44" y="41" font-family="Inter, sans-serif" font-weight="600" font-size="9.5" letter-spacing="1.1" fill="#64748B">&amp; MAHINDRA LTD.</text>
            </svg>
          </div>
        `;
      default:
        return `<span class="partner-text-fallback">${clientId}</span>`;
    }
  }

  /**
   * Crisp CAD/blueprint-style SVG illustration for each sheet metal product
   */
  function ProductBlueprintSVG(type) {
    const shapes = {
      "door-panel": `
        <path d="M55 32 L175 32 L210 78 L210 132 L45 132 L45 65 Z" fill="rgba(11,61,145,0.08)" stroke="#0B3D91" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M65 44 L165 44 L190 76 L65 76 Z" fill="rgba(74,144,226,0.12)" stroke="#0B3D91" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="58" y1="92" x2="196" y2="92" stroke="#D62828" stroke-width="1.8"/>
        <rect x="148" y="83" width="26" height="9" rx="3" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.6"/>
        <circle cx="56" cy="122" r="3" fill="#D62828"/>
        <circle cx="198" cy="122" r="3" fill="#D62828"/>
      `,
      "fender-panel": `
        <path d="M40 124 L40 82 Q55 46 115 44 L215 44 L215 86 L185 86 Q150 86 142 124 L118 124 Q112 88 84 88 Q58 88 54 124 Z" fill="rgba(11,61,145,0.08)" stroke="#0B3D91" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M62 124 A34 34 0 0 1 130 124" fill="none" stroke="#D62828" stroke-width="2" stroke-dasharray="5 3"/>
        <circle cx="182" cy="60" r="5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.8"/>
        <circle cx="202" cy="60" r="3" fill="#D62828"/>
      `,
      "cross-member": `
        <path d="M35 66 L72 52 L188 52 L225 66 L225 104 L188 94 L72 94 L35 104 Z" fill="rgba(11,61,145,0.09)" stroke="#0B3D91" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="85" y="64" width="90" height="18" rx="3" fill="rgba(214,40,40,0.1)" stroke="#D62828" stroke-width="1.6"/>
        <circle cx="52" cy="78" r="4.5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.8"/>
        <circle cx="208" cy="78" r="4.5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.8"/>
        <line x1="35" y1="118" x2="225" y2="118" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3 3"/>
      `,
      "mounting-bracket": `
        <path d="M58 120 L58 54 L96 38 L168 38 L168 72 L198 92 L198 120 Z" fill="rgba(11,61,145,0.09)" stroke="#0B3D91" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M84 54 L148 54 L148 88 L84 88 Z" fill="rgba(74,144,226,0.14)" stroke="#0B3D91" stroke-width="1.5"/>
        <circle cx="116" cy="71" r="10" fill="#FFFFFF" stroke="#D62828" stroke-width="2"/>
        <circle cx="74" cy="106" r="4.5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.8"/>
        <circle cx="180" cy="106" r="4.5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.8"/>
      `,
      "sill-beam": `
        <path d="M28 84 L55 58 L205 58 L232 84 L232 108 L28 108 Z" fill="rgba(11,61,145,0.09)" stroke="#0B3D91" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="48" y1="74" x2="212" y2="74" stroke="#D62828" stroke-width="1.8"/>
        <line x1="42" y1="94" x2="218" y2="94" stroke="#0B3D91" stroke-width="1.4" stroke-dasharray="6 4"/>
        <circle cx="68" cy="84" r="3.5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.6"/>
        <circle cx="130" cy="84" r="3.5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.6"/>
        <circle cx="192" cy="84" r="3.5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.6"/>
      `,
      "radiator-frame": `
        <rect x="42" y="38" width="176" height="88" rx="6" fill="rgba(11,61,145,0.08)" stroke="#0B3D91" stroke-width="2.2"/>
        <rect x="66" y="54" width="128" height="56" rx="4" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.8"/>
        <line x1="130" y1="38" x2="130" y2="126" stroke="#D62828" stroke-width="1.8"/>
        <circle cx="54" cy="48" r="3.2" fill="#D62828"/>
        <circle cx="206" cy="48" r="3.2" fill="#D62828"/>
        <circle cx="54" cy="116" r="3.2" fill="#D62828"/>
        <circle cx="206" cy="116" r="3.2" fill="#D62828"/>
      `,
      "wheel-housing": `
        <path d="M46 118 L46 86 Q60 38 130 38 Q200 38 214 86 L214 118 L182 118 Q174 72 130 72 Q86 72 78 118 Z" fill="rgba(11,61,145,0.09)" stroke="#0B3D91" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M64 112 Q78 56 130 56 Q182 56 196 112" fill="none" stroke="#D62828" stroke-width="1.8" stroke-dasharray="5 3"/>
        <circle cx="58" cy="108" r="3" fill="#0B3D91"/>
        <circle cx="202" cy="108" r="3" fill="#0B3D91"/>
      `,
      "battery-tray": `
        <polygon points="48,96 76,52 198,52 216,96 188,120 68,120" fill="rgba(11,61,145,0.08)" stroke="#0B3D91" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="82" y="66" width="96" height="36" rx="3" fill="rgba(74,144,226,0.14)" stroke="#0B3D91" stroke-width="1.6"/>
        <line x1="98" y1="74" x2="162" y2="74" stroke="#D62828" stroke-width="2"/>
        <line x1="98" y1="84" x2="162" y2="84" stroke="#D62828" stroke-width="2"/>
        <line x1="98" y1="94" x2="162" y2="94" stroke="#D62828" stroke-width="2"/>
      `,
      "two-wheeler-guard": `
        <path d="M44 102 Q72 44 152 48 L216 64 L204 106 L142 92 Q92 86 64 114 Z" fill="rgba(11,61,145,0.09)" stroke="#0B3D91" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="76" cy="92" r="6" fill="#FFFFFF" stroke="#D62828" stroke-width="2"/>
        <circle cx="188" cy="78" r="5" fill="#FFFFFF" stroke="#0B3D91" stroke-width="1.8"/>
        <path d="M98 72 L166 72" stroke="#D62828" stroke-width="1.8" stroke-linecap="round"/>
      `
    };

    const body = shapes[type] || shapes["mounting-bracket"];
    return `
      <svg viewBox="0 0 260 156" class="product-blueprint-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
        <defs>
          <pattern id="ci-grid-${type}" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(11, 61, 145, 0.08)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="260" height="156" fill="url(#ci-grid-${type})"/>
        ${body}
      </svg>
    `;
  }

  /**
   * Reusable B2B Product Card
   */
  function ProductCard(product) {
    return `
      <article class="product-card" data-category="${product.category}">
        <div class="product-card-media">
          <div class="product-card-badges">
            <span class="product-cat-badge">${product.category}</span>
            <span class="product-sku-badge">${product.partNumber}</span>
          </div>
          <img src="${product.image}" alt="${product.name} (${product.partNumber})" class="product-card-img" loading="lazy">
        </div>
        <div class="product-card-body">
          <h3 class="product-card-title">${product.name}</h3>
          <p class="product-card-desc">${product.shortDesc}</p>
          <div class="product-spec-chips">
            <span class="product-spec-chip"><i class="fas fa-layer-group" aria-hidden="true"></i> ${product.materialGrade}</span>
            <span class="product-spec-chip"><i class="fas fa-ruler-vertical" aria-hidden="true"></i> ${product.thickness}</span>
            <span class="product-spec-chip"><i class="fas fa-boxes-stacked" aria-hidden="true"></i> MOQ: ${product.moq}</span>
          </div>
          <div class="product-card-actions">
            <button type="button" class="btn btn-navy btn-sm product-detail-trigger" data-product-id="${product.id}">
              <i class="fas fa-eye" aria-hidden="true"></i> View Details
            </button>
            <a href="#/contact?intent=rfq&product=${encodeURIComponent(product.id)}" class="btn btn-outline btn-sm">
              Request Quote <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /**
   * Accessible Product Details Modal Shell
   */
  function ProductModalShell() {
    return `
      <div class="product-modal-backdrop" id="product-detail-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" hidden>
        <div class="product-modal-dialog">
          <button type="button" class="product-modal-close" id="product-modal-close" aria-label="Close product details">
            <i class="fas fa-times" aria-hidden="true"></i>
          </button>
          <div class="product-modal-content" id="product-modal-content"></div>
        </div>
      </div>
    `;
  }

  /**
   * 4-step Quality & Process workflow strip
   */
  function ProcessWorkflow(steps = db.processSteps) {
    return `
      <div class="process-grid">
        ${steps
          .map(
            (s, idx) => `
          <div class="process-step">
            <div class="process-step-top">
              <span class="process-num">${s.step}</span>
              <div class="process-icon"><i class="fas ${s.icon}" aria-hidden="true"></i></div>
              ${idx < steps.length - 1 ? `<span class="process-connector" aria-hidden="true"></span>` : ""}
            </div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  window.CIComponents = {
    Logo,
    Navbar,
    Footer,
    SectionHeader,
    PageHero,
    StatCard,
    CTASection,
    ClientLogoMark,
    ProcessWorkflow,
    ProductBlueprintSVG,
    ProductCard,
    ProductModalShell
  };
})();
