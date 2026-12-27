// components.js
// Reusable UI layout components for Creative Industries B2B corporate site

(function () {
  const db = window.CreativeData;

  /**
   * Redesigned industrial vector SVG logo reflecting precision automotive
   * sheet metal stamping and fabrication (deep navy, crisp white, crimson).
   */
  function Logo(variant = "light") {
    const isDark = variant === "dark";
    const titleColor = isDark ? "#FFFFFF" : "#0B3D91";
    const subColor = isDark ? "#CBD5E1" : "#475569";
    const bgFill = isDark ? "#FFFFFF" : "url(#ciLogoGrad)";
    const cStroke = isDark ? "#0B3D91" : "#FFFFFF";
    const iFill = isDark ? "#0B3D91" : "#FFFFFF";
    const gradId = isDark ? "ciLogoGradDark" : "ciLogoGrad";

    return `
      <span class="ci-logo ${isDark ? "ci-logo--dark" : "ci-logo--light"}">
        <svg class="ci-logo-mark" width="44" height="44" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0B3D91"/>
              <stop offset="100%" stop-color="#062356"/>
            </linearGradient>
          </defs>
          <!-- Chamfered precision stamping die plate -->
          <polygon points="8,2 38,2 46,10 46,40 38,46 10,46 2,38 2,8" fill="${bgFill}" />
          <!-- Inner crisp bevel hairline -->
          <polygon points="9.5,5.5 36.2,5.5 42.5,11.8 42.5,38.5 36.2,42.5 11.5,42.5 5.5,36.5 5.5,9.5" stroke="${isDark ? "#E2E8F0" : "rgba(255,255,255,0.22)"}" stroke-width="1" fill="none" />
          <!-- Crimson precision shear / die-cut corner accent -->
          <polygon points="36.5,2 46,11.5 46,18 30,2" fill="#D62828"/>
          <!-- Precision stamped 'C' contour -->
          <path d="M27.5 16.5H17.5C14.7 16.5 12.5 18.7 12.5 21.5V26.5C12.5 29.3 14.7 31.5 17.5 31.5H27.5" stroke="${cStroke}" stroke-width="4.2" stroke-linecap="square" stroke-linejoin="miter"/>
          <!-- Precision vertical 'I' punch bar -->
          <rect x="31" y="14.4" width="4.4" height="19.2" fill="${iFill}"/>
          <!-- Crimson datum registration bar under I -->
          <rect x="12.5" y="34.8" width="22.9" height="2.4" fill="#D62828"/>
        </svg>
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
              <li><a href="#/what-we-do"><i class="fas fa-angle-right" aria-hidden="true"></i> What We Do</a></li>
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
   * Reusable inner-page hero banner with navy factory overlay
   */
  function PageHero({ eyebrow = "", title, subtitle = "", bgImage = "hero_banner.png", currentPage = "" }) {
    return `
      <section class="page-hero" style="background-image: url('${bgImage}');">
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
    ProcessWorkflow
  };
})();
