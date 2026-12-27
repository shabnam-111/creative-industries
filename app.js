// app.js
// SPA Controller for Creative Industries B2B Corporate & Manufacturing Portfolio

(function () {
  const db = window.CreativeData;
  const ui = window.CIComponents;

  if (!db || !ui) {
    console.error("Required scripts (data.js / components.js) failed to load.");
    return;
  }

  // --- HELPER: TOAST NOTIFICATION ---
  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const iconMap = {
      success: { icon: "fa-check-circle", color: "#15803D" },
      error: { icon: "fa-exclamation-circle", color: "#D62828" },
      info: { icon: "fa-info-circle", color: "#0B3D91" }
    };
    const meta = iconMap[type] || iconMap.info;

    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <i class="fas ${meta.icon}" style="color:${meta.color}; font-size:1.05rem;" aria-hidden="true"></i>
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(24px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 4200);
  }

  // --- HELPER: ANIMATED STAT COUNTERS ---
  function initCounters() {
    const counters = document.querySelectorAll(".stat-number[data-target]");
    if (!counters.length) return;

    const animateEl = (el) => {
      if (el.dataset.animated === "true") return;
      el.dataset.animated = "true";
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || "";
      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.max(1, Math.round(eased * target));
        el.textContent = `${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      }
      requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateEl(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(animateEl);
    }
  }

  // --- HELPER: SUBTLE SCROLL REVEAL ---
  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    targets.forEach((el) => obs.observe(el));
  }

  // --- PAGE 1: HOME (9 Distinct Sections) ---
  function renderHome() {
    return `
      <!-- 1. Hero Section -->
      <section class="hero-banner">
        <div class="hero-bg-layer motion-home" style="background-image: url('hero_banner.png');" aria-hidden="true"></div>
        <div class="hero-grid-accent" aria-hidden="true"></div>
        <div class="hero-light-sweep" aria-hidden="true"></div>
        <div class="hero-particles" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="hero-inner">
          <div class="hero-content">
            <span class="hero-eyebrow"><i class="fas fa-certificate" aria-hidden="true"></i> ${db.company.badge}</span>
            <h1 class="hero-headline">Precision Automotive<br>Sheet Metal Solutions</h1>
            <p class="hero-subheading">
              Trusted Faridabad manufacturing partner supplying OEM-grade sheet metal stamping, deep drawing components, and custom fabricated assemblies to India's leading automotive brands and procurement networks.
            </p>
            <div class="hero-btns">
              <a href="#/services" class="btn btn-secondary btn-lg">
                <i class="fas fa-cogs" aria-hidden="true"></i> Explore Services
              </a>
              <a href="#/contact?intent=rfq" class="btn btn-primary btn-lg">
                <i class="fas fa-file-signature" aria-hidden="true"></i> Request a Quote
              </a>
            </div>
            <div class="hero-highlights">
              <span><i class="fas fa-check-circle" aria-hidden="true"></i> CR3 / CR4 / HSS / GI Steel</span>
              <span><i class="fas fa-check-circle" aria-hidden="true"></i> ISO 2768 (±0.05 mm) Tolerance</span>
              <span><i class="fas fa-check-circle" aria-hidden="true"></i> Pan-India Freight Dispatch</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Trust & Impact Metrics Strip -->
      <section class="metrics-strip" aria-label="Key Manufacturing Metrics">
        <div class="container">
          <div class="metrics-grid">
            ${db.stats.map((s) => ui.StatCard(s)).join("")}
          </div>
        </div>
      </section>

      <!-- 3. Who We Are (Snapshot) -->
      <section class="section">
        <div class="container">
          <div class="split-layout reveal">
            <div class="split-copy">
              ${ui.SectionHeader({
                eyebrow: "Who We Are",
                title: "Engineering Discipline Rooted in Faridabad's Automotive Hub",
                align: "left"
              })}
              <p>
                With <strong>6+ years of specialized manufacturing experience</strong> operating from Sector-23, Faridabad, Creative Industries delivers precision-pressed sheet metal components engineered for demanding automotive and industrial supply chains.
              </p>
              <p>
                We combine verified raw steel coil inventory, progressive stamping presses, deep-drawing capability, and ISO 9001 conformant quality checks—giving OEM buyers, Tier-1 assemblers, and national procurement teams dependable single-origin fulfillment.
              </p>
              <ul class="inline-check-list">
                <li><i class="fas fa-check-circle" aria-hidden="true"></i> Single-Origin Faridabad Works</li>
                <li><i class="fas fa-check-circle" aria-hidden="true"></i> Zero-Defect Quality Release</li>
                <li><i class="fas fa-check-circle" aria-hidden="true"></i> Ready Steel Coil Reserves</li>
                <li><i class="fas fa-check-circle" aria-hidden="true"></i> 24-Hr Engineering RFQ Desk</li>
              </ul>
              <a href="#/about" class="btn btn-navy">
                About Creative Industries <i class="fas fa-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
            <div class="split-media">
              <div class="media-frame">
                <img src="stamping_facility.jpg" alt="Modern automotive sheet metal stamping press line and steel coil inventory at Creative Industries" loading="lazy">
              </div>
              <div class="media-float-badge">
                <strong>Faridabad Works</strong>
                <span>Sector-23 • Haryana, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Core Capabilities (Services) -->
      <section class="section section--tinted">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Our Services",
            title: "Core Manufacturing Capabilities",
            subtitle: "From progressive stamping dies to custom-fabricated structural assemblies, every process is built for repeatability and high-volume B2B reliability."
          })}
          <div class="capabilities-grid reveal">
            ${db.capabilities
              .map(
                (cap) => `
              <article class="capability-card">
                <div class="card-icon-box"><i class="fas ${cap.icon}" aria-hidden="true"></i></div>
                <h3>${cap.title}</h3>
                <p>${cap.shortDesc}</p>
                <a href="#/services" class="text-link">
                  View Service <i class="fas fa-arrow-right" aria-hidden="true"></i>
                </a>
              </article>
            `
              )
              .join("")}
          </div>
          <div class="section-action-row">
            <a href="#/services" class="btn btn-outline">
              Explore All Services &amp; Quality Standards <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </section>

      <!-- 4.5 Featured Products Showcase -->
      <section class="section" id="home-products-section">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Product Catalog",
            title: "Precision Sheet Metal Products",
            subtitle: "Explore our core automotive stampings, deep-drawn housings, and structural brackets. Click any part to inspect full technical specifications."
          })}
          <div class="product-filter-bar reveal" role="tablist" aria-label="Filter featured products by category">
            ${db.productCategories
              .map(
                (cat, idx) => `
              <button type="button" class="filter-pill ${idx === 0 ? "active" : ""}" data-home-filter="${cat}" role="tab" aria-selected="${idx === 0 ? "true" : "false"}">
                ${cat}
              </button>
            `
              )
              .join("")}
          </div>
          <div class="products-grid reveal" id="home-products-grid">
            ${db.products
              .filter((p) => p.featured)
              .map((p) => ui.ProductCard(p))
              .join("")}
          </div>
          <div class="section-action-row">
            <a href="#/products" class="btn btn-outline">
              Explore Full Product Catalog (${db.products.length} Parts) <i class="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </section>

      <!-- 5. Why Choose Creative Industries (6-Card Grid) -->
      <section class="section">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Our Advantage",
            title: "Why Choose Creative Industries",
            subtitle: "Built to meet the strict quality tolerances, dispatch speed, and accountability standards expected by corporate procurement teams."
          })}
          <div class="why-grid reveal">
            ${db.whyChoose
              .map(
                (item) => `
              <div class="why-card">
                <div class="why-icon"><i class="fas ${item.icon}" aria-hidden="true"></i></div>
                <div class="why-info">
                  <h3>${item.title}</h3>
                  <p>${item.desc}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 6. Quality & Process Overview (4-Step Workflow) -->
      <section class="section section--tinted">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "How We Deliver",
            title: "Quality & Process Workflow",
            subtitle: "A structured four-stage execution pipeline turning engineering specifications into dispatch-ready, inspection-cleared components."
          })}
          <div class="reveal">
            ${ui.ProcessWorkflow()}
          </div>
        </div>
      </section>

      <!-- 7. Major B2B Clients Showcase -->
      <section class="section">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Trusted Partnerships",
            title: "Major B2B Clients & OEM Partners",
            subtitle: "Supplying automotive leaders and enterprise industrial procurement platforms across India."
          })}
          <div class="clients-bar reveal">
            ${db.clients
              .map(
                (client) => `
              <a href="#/clients" class="client-logo-tile" title="${client.name}">
                ${ui.ClientLogoMark(client.id)}
                <span class="client-logo-caption">${client.sector}</span>
              </a>
            `
              )
              .join("")}
          </div>
          <p class="trust-statement-box">
            Long-term trust earned through verified steel grades, predictable 98% on-time delivery performance, and responsive Faridabad-based engineering support.
            <a href="#/clients" class="text-link" style="margin-left:0.5rem;">View Client Partnerships <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
          </p>
        </div>
      </section>

      <!-- 8. Industries & Applications Served -->
      <section class="section section--tinted">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Sectors Served",
            title: "Industries & Applications",
            subtitle: "Delivering structural integrity and dependable supply across key mobility and industrial manufacturing ecosystems."
          })}
          <div class="industries-grid reveal">
            ${db.industries
              .map(
                (ind) => `
              <div class="industry-card">
                <div class="card-icon-box"><i class="fas ${ind.icon}" aria-hidden="true"></i></div>
                <h3>${ind.title}</h3>
                <p>${ind.desc}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 9. Closing B2B Inquiry Banner (Footer Lead-In) -->
      ${ui.CTASection()}
    `;
  }

  // --- PAGE 2.5: PRODUCTS CATALOG ---
  function renderProducts() {
    return `
      ${ui.PageHero({
        eyebrow: "Product Catalog",
        title: "OEM-Grade Sheet Metal Components",
        subtitle: "Browse our production-ready automotive body panels, heavy-gauge chassis brackets, deep-drawn housings, and EV assemblies manufactured at Faridabad Works.",
        bgImage: "stamping_facility.jpg",
        currentPage: "Products",
        motionClass: "motion-services"
      })}

      <section class="section">
        <div class="container">
          <div class="catalog-toolbar reveal">
            <div class="product-filter-bar" role="tablist" aria-label="Filter catalog by category">
              ${db.productCategories
                .map(
                  (cat, idx) => `
                <button type="button" class="filter-pill ${idx === 0 ? "active" : ""}" data-catalog-filter="${cat}" role="tab" aria-selected="${idx === 0 ? "true" : "false"}">
                  ${cat}
                </button>
              `
                )
                .join("")}
            </div>
            <div class="catalog-search-wrap">
              <i class="fas fa-search" aria-hidden="true"></i>
              <input type="search" id="catalog-search-input" class="catalog-search-input" placeholder="Search part name, SKU, or steel grade (e.g. HSS 590)..." aria-label="Search products">
            </div>
          </div>

          <div class="catalog-count-row" id="catalog-count-row">
            Showing <strong>${db.products.length}</strong> of ${db.products.length} sheet metal components
          </div>

          <div class="products-grid reveal" id="catalog-products-grid">
            ${db.products.map((p) => ui.ProductCard(p)).join("")}
          </div>

          <div class="catalog-empty-state" id="catalog-empty-state" hidden>
            <i class="fas fa-box-open" aria-hidden="true"></i>
            <h3>No matching components found</h3>
            <p>Try clearing your search term or selecting another category. Need a custom built-to-print part?</p>
            <a href="#/contact?intent=rfq" class="btn btn-primary">Request Custom Fabrication</a>
          </div>
        </div>
      </section>

      ${ui.CTASection({
        eyebrow: "Custom Tooling & Built-to-Print",
        title: "Need a Custom Sheet Metal Part Not Listed Above?",
        subtitle: "Share your 2D/CAD drawings or sample part with our Faridabad engineering desk for a custom stamping or deep-drawing quotation within 24 hours."
      })}
    `;
  }

  // --- PAGE 2: SERVICES (4 Detailed Sections + CTA) ---
  function renderServices() {
    return `
      <!-- 1. Page Hero -->
      ${ui.PageHero({
        eyebrow: "Manufacturing Services",
        title: "Precision Engineering for High-Volume B2B Demands",
        subtitle: "Integrated sheet metal stamping, deep drawing, custom fabrication, and nationwide logistics—engineered from our Faridabad works to satisfy OEM tolerances.",
        bgImage: "stamping_facility.jpg",
        currentPage: "Services",
        motionClass: "motion-services"
      })}

      <!-- 2. Core Manufacturing Services -->
      <section class="section">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Core Services",
            title: "Sheet Metal Manufacturing Pillars",
            subtitle: "Built-to-print precision across cold-rolled, deep-draw, high-strength, and galvanized steel gauges from 0.8 mm to 3.0 mm."
          })}
          <div class="services-detail-grid reveal">
            ${db.capabilities
              .map(
                (cap) => `
              <article class="service-detail-card">
                <div class="service-detail-header">
                  <div class="card-icon-box" style="margin-bottom:0;"><i class="fas ${cap.icon}" aria-hidden="true"></i></div>
                  <h3>${cap.title}</h3>
                </div>
                <p>${cap.fullDesc}</p>
                <div class="service-specs-list">
                  ${cap.specs
                    .map(
                      (sp) => `
                    <div class="service-spec-row">
                      <span class="service-spec-key">${sp.label}</span>
                      <span class="service-spec-val">${sp.value}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
                <div class="service-apps">
                  ${cap.applications.map((a) => `<span class="partner-tag"><i class="fas fa-check" aria-hidden="true"></i> ${a}</span>`).join("")}
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 3. Quality Assurance & Tolerances -->
      <section class="section section--tinted">
        <div class="container">
          <div class="split-layout reveal" style="margin-bottom:3.5rem;">
            <div class="split-copy">
              ${ui.SectionHeader({
                eyebrow: "Quality Assurance",
                title: "ISO 9001 Conformance & Zero-Defect Inspection",
                subtitle: "Every batch is verified from incoming steel coil certification through final gauge and visual release.",
                align: "left"
              })}
              <p>
                Dimensional accuracy and metallurgical consistency define structural safety in automotive assemblies. Our quality checks align with <strong>ISO 9001 management practices</strong> and <strong>ISO 2768 stamping tolerance guidelines (±0.05 mm nominal core thickness)</strong>.
              </p>
              <p>
                Dedicated checking fixtures, calibrated vernier metrology, weld-integrity screening, and anti-corrosion surface preparation ensure every consignment arrives ready for assembly or coating.
              </p>
            </div>
            <div class="split-media">
              <div class="media-frame">
                <img src="quality_inspection.jpg" alt="Quality control engineer inspecting a stamped automotive steel bracket with digital caliper on a checking fixture" loading="lazy">
              </div>
              <div class="media-float-badge">
                <strong>±0.05 mm</strong>
                <span>ISO 2768 Nominal Guideline</span>
              </div>
            </div>
          </div>

          <div class="qa-grid reveal" style="margin-bottom:3rem;">
            ${db.qualityCheckpoints
              .map(
                (q) => `
              <div class="qa-card">
                <div class="why-icon"><i class="fas ${q.icon}" aria-hidden="true"></i></div>
                <div>
                  <h3>${q.title}</h3>
                  <p>${q.desc}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <h3 style="font-size:1.25rem; margin-bottom:1rem; color:var(--primary-blue);">Material Grades &amp; Working Readiness</h3>
          <div class="data-table-wrap reveal">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Steel Grade</th>
                  <th>Classification</th>
                  <th>Thickness Range</th>
                  <th>Key Property</th>
                  <th>Typical Automotive Applications</th>
                </tr>
              </thead>
              <tbody>
                ${db.materialGrades
                  .map(
                    (m) => `
                  <tr>
                    <td><strong>${m.grade}</strong></td>
                    <td>${m.type}</td>
                    <td>${m.thickness}</td>
                    <td>${m.strength}</td>
                    <td>${m.typicalUse}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 4. End-to-End Supply Chain & Logistics -->
      <section class="section">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Supply Chain & Logistics",
            title: "From Raw Coil Reserves to Plant-Floor Delivery",
            subtitle: "Strategic inventory staging and trusted national freight partnerships deliver predictable pan-India fulfillment."
          })}
          <div class="logistics-grid reveal">
            ${db.logisticsHighlights
              .map(
                (item) => `
              <div class="logistics-card">
                <div class="card-icon-box"><i class="fas ${item.icon}" aria-hidden="true"></i></div>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
              </div>
            `
              )
              .join("")}
          </div>

          <h3 style="font-size:1.25rem; margin-bottom:1rem; color:var(--primary-blue);">Standard Regional Dispatch &amp; Transit SLAs</h3>
          <div class="data-table-wrap reveal">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Destination Region</th>
                  <th>Standard Transit Window</th>
                  <th>Freight Mode</th>
                </tr>
              </thead>
              <tbody>
                ${db.transitSlas
                  .map(
                    (sla) => `
                  <tr>
                    <td><strong>${sla.region}</strong></td>
                    <td>${sla.transit}</td>
                    <td>${sla.mode}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      ${ui.CTASection({
        eyebrow: "Engineering & RFQ Desk",
        title: "Need Custom Stamping or High-Volume Production?",
        subtitle: "Share your part drawings, steel specifications, or monthly schedule requirements to receive a tailored quotation within 24 hours.",
        secondaryText: "Review Partner SLAs",
        secondaryHref: "#/clients",
        secondaryIsExternal: false
      })}
    `;
  }

  // --- PAGE 3: CLIENTS (3 Detailed Sections + CTA) ---
  function renderClients() {
    return `
      <!-- 1. Page Hero -->
      ${ui.PageHero({
        eyebrow: "Our Valued Partners",
        title: "Preferred Sheet Metal Partner to India's Automotive Leaders",
        subtitle: "Trusted by OEM ecosystems and enterprise industrial procurement platforms that depend on consistent quality, verified materials, and punctual B2B delivery.",
        bgImage: "clients_assembly.jpg",
        currentPage: "Clients",
        motionClass: "motion-clients"
      })}

      <!-- 2. Featured B2B Partners Grid -->
      <section class="section">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Featured B2B Partners",
            title: "Proven Relationships Across OEM & Procurement Channels",
            subtitle: "Serving leading two-wheeler, passenger vehicle, commercial mobility, and national B2B industrial supply networks."
          })}
          <div class="partners-detail-grid reveal">
            ${db.clients
              .map(
                (c) => `
              <article class="partner-card">
                <div class="partner-card-top">
                  ${ui.ClientLogoMark(c.id, "lg")}
                  <span class="partner-sector-pill">${c.relationship}</span>
                </div>
                <h3>${c.name}</h3>
                <p>${c.summary}</p>
                <div class="partner-highlights">
                  ${c.highlights.map((h) => `<span class="partner-tag"><i class="fas fa-check-circle" aria-hidden="true"></i> ${h}</span>`).join("")}
                </div>
              </article>
            `
              )
              .join("")}
          </div>

          <div class="testimonials-grid reveal">
            ${db.testimonials
              .map(
                (t) => `
              <blockquote class="testimonial-card ${t.accent === "red" ? "testimonial-card--red" : ""}">
                <p class="testimonial-quote">&ldquo;${t.quote}&rdquo;</p>
                <footer class="testimonial-author">${t.author}</footer>
                <div class="testimonial-org">${t.org}</div>
              </blockquote>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 3. How We Partner with Procurement Teams -->
      <section class="section section--navy">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Procurement SLAs",
            title: "How We Partner with Procurement Teams",
            subtitle: "Clear operational commitments built to eliminate vendor friction and keep production schedules resilient.",
            light: true
          })}
          <div class="sla-grid reveal">
            ${db.procurementSlas
              .map(
                (s) => `
              <div class="sla-card">
                <div class="sla-metric">${s.metric}</div>
                <h3>${s.title}</h3>
                <p>${s.desc}</p>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="onboarding-strip reveal">
            ${db.onboardingSteps
              .map(
                (step) => `
              <div class="onboarding-step">
                <span class="onboarding-step-num">STEP ${step.step}</span>
                <h4>${step.title}</h4>
                <p>${step.desc}</p>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="section-action-row">
            <a href="#/contact?intent=vendor" class="btn btn-primary btn-lg">
              <i class="fas fa-handshake" aria-hidden="true"></i> Start Vendor Onboarding / RFQ
            </a>
          </div>
        </div>
      </section>

      ${ui.CTASection({
        eyebrow: "Direct Vendor Desk",
        title: "Looking for a Dependable Tier-2 / OEM Sheet Metal Vendor?",
        subtitle: "Connect directly with our Faridabad leadership and engineering desk for capability credentials, sampling alignment, or bulk quotations.",
        primaryText: "Initiate RFQ Discussion",
        primaryHref: "#/contact?intent=rfq"
      })}
    `;
  }

  // --- PAGE 4: ABOUT US (4 Detailed Sections + CTA) ---
  function renderAbout() {
    return `
      <!-- 1. Company Story & Hero -->
      ${ui.PageHero({
        eyebrow: "About Creative Industries",
        title: "6+ Years of Precision Sheet Metal Manufacturing in Faridabad",
        subtitle: "Built on engineering discipline, verified raw steel quality, and direct accountability to India's automotive and industrial supply chain.",
        bgImage: "quality_inspection.jpg",
        currentPage: "About Us",
        motionClass: "motion-about"
      })}

      <section class="section">
        <div class="container">
          <div class="split-layout reveal">
            <div class="split-copy">
              ${ui.SectionHeader({
                eyebrow: "Our Story",
                title: "Built Inside One of India's Premier Automotive Belts",
                align: "left"
              })}
              <p>
                Operating out of <strong>MCF-10659, Gali No. 34, Sanjay Colony, Sector-23, Faridabad, Haryana</strong>, Creative Industries brings over <strong>6+ years of specialized experience</strong> manufacturing automotive sheet metal stamping, deep drawing, and custom-fabricated components.
              </p>
              <p>
                From our single-origin Faridabad works, we serve OEMs, Tier-1 vendor nodes, and national industrial procurement platforms with components pressed from verified CR3, CR4 (DDQ), high-strength HSS grades, and galvanized steel coils.
              </p>
              <p>
                Every consignment reflects our core belief: structural accuracy, honest timelines, and rapid communication turn first-time orders into enduring manufacturing partnerships.
              </p>
            </div>
            <div class="split-media">
              <div class="media-frame">
                <img src="quality_inspection.jpg" alt="Precision metrology inspection of stamped automotive component at Creative Industries" loading="lazy">
              </div>
              <div class="media-float-badge">
                <strong>6+ Years • Est. ${db.company.founded}</strong>
                <span>Specialized B2B Manufacturing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Mission, Vision & Engineering Standards -->
      <section class="section section--tinted">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Purpose & Standards",
            title: "Mission, Vision & Engineering Discipline",
            subtitle: "Anchored in zero-defect manufacturing, structural precision, and long-term OEM reliability."
          })}
          <div class="mission-grid reveal">
            ${db.aboutValues
              .map(
                (v) => `
              <div class="mission-card ${v.accent === "red" ? "mission-card--red" : ""}">
                <h3><i class="fas ${v.icon}" aria-hidden="true"></i> ${v.title}</h3>
                <p>${v.desc}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 3. Faridabad Facility & Operational Strength -->
      <section class="section">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Infrastructure",
            title: "Faridabad Facility & Operational Strength",
            subtitle: "Centralized control over raw materials, pressing, fabrication, inspection, and dispatch from one integrated facility."
          })}
          <div class="split-layout split-layout--reverse reveal">
            <div class="split-media">
              <div class="media-frame">
                <img src="stamping_facility.jpg" alt="Faridabad stamping facility showing progressive press lines and cold rolled steel coils" loading="lazy">
              </div>
            </div>
            <div class="facility-grid" style="grid-template-columns:1fr; gap:1.15rem;">
              ${db.facilityHighlights
                .map(
                  (f) => `
                <div class="facility-card">
                  <div class="why-icon"><i class="fas ${f.icon}" aria-hidden="true"></i></div>
                  <div>
                    <h3>${f.title}</h3>
                    <p>${f.desc}</p>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Leadership & Commitment to Reliability -->
      <section class="section section--tinted">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Leadership & Values",
            title: "Accountability, Transparency & Made in India Pride",
            subtitle: "Direct leadership oversight ensures every commitment from RFQ to freight delivery carries clear ownership."
          })}
          <div class="leadership-grid reveal">
            ${db.leadershipPillars
              .map(
                (p) => `
              <div class="leadership-card">
                <div class="card-icon-box"><i class="fas ${p.icon}" aria-hidden="true"></i></div>
                <h3>${p.title}</h3>
                <p>${p.desc}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      ${ui.CTASection({
        eyebrow: "Work With Us",
        title: "Schedule a Plant Discussion or Request Our Capability Profile",
        subtitle: "Reach out to our leadership and engineering desk at Sector-23, Faridabad to discuss your manufacturing requirements."
      })}
    `;
  }

  // --- PAGE 5: CONTACT US (3 Detailed Sections) ---
  function renderContact(queryParams) {
    const c = db.company;
    const intent = queryParams?.get("intent") || "";
    const productId = queryParams?.get("product") || "";
    const selectedProduct = productId ? db.products.find((p) => p.id === productId) : null;
    const preselectedType =
      intent === "vendor"
        ? "Vendor Onboarding"
        : intent === "support"
        ? "Technical Support"
        : "RFQ / Bulk Order";
    const prefilledMessage = selectedProduct
      ? `Product Inquiry: ${selectedProduct.name} (${selectedProduct.partNumber})\nMaterial Grade: ${selectedProduct.materialGrade} (${selectedProduct.thickness})\nEstimated Quantity: ${selectedProduct.moq}+\nDelivery Location: `
      : "";

    return `
      <!-- 1. Page Hero & Direct Channels -->
      ${ui.PageHero({
        eyebrow: "24-Hour RFQ Response",
        title: "Connect with Our Faridabad Engineering & Sales Desk",
        subtitle: "Send technical drawings, bulk volume inquiries, or vendor onboarding requests. Every corporate inquiry receives a structured response within 24 hours.",
        bgImage: "contact_facility_exterior.jpg",
        currentPage: "Contact Us",
        motionClass: "motion-contact"
      })}

      <section class="section section--tinted section--compact">
        <div class="container">
          <div class="contact-channels-grid reveal">
            <div class="contact-channel-card">
              <div class="card-icon-box" style="margin-bottom:0.5rem;"><i class="fas fa-map-marker-alt" aria-hidden="true"></i></div>
              <h3>Faridabad Works</h3>
              <p>${c.addressLine1}, ${c.addressLine2}<br>${c.cityStatePin}</p>
              <a href="${c.mapDirectionsUrl}" target="_blank" rel="noopener noreferrer" class="contact-accent-link">Get Directions &rarr;</a>
            </div>
            <div class="contact-channel-card">
              <div class="card-icon-box" style="margin-bottom:0.5rem;"><i class="fas fa-phone-alt" aria-hidden="true"></i></div>
              <h3>Business Phone</h3>
              <a href="tel:${c.phoneHref}" class="contact-accent-link" style="font-size:1.02rem;">${c.phoneDisplay}</a>
              <p>Direct B2B &amp; RFQ Desk</p>
            </div>
            <div class="contact-channel-card">
              <div class="card-icon-box" style="margin-bottom:0.5rem;"><i class="fas fa-envelope" aria-hidden="true"></i></div>
              <h3>B2B Inquiry Email</h3>
              <a href="mailto:${c.email}" class="contact-accent-link">${c.email}</a>
              <p>RFQs, drawings &amp; vendor onboarding</p>
            </div>
            <div class="contact-channel-card">
              <div class="card-icon-box" style="margin-bottom:0.5rem;"><i class="fas fa-clock" aria-hidden="true"></i></div>
              <h3>Working Hours</h3>
              <p><strong>${c.workingDays}</strong><br>${c.workingHours}</p>
              <p>${c.sundayNote}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Professional B2B Inquiry / RFQ Form -->
      <section class="section" id="rfq-section">
        <div class="container">
          <div class="contact-form-layout reveal">
            <aside class="contact-form-aside">
              <span class="cta-eyebrow">Procurement Desk</span>
              <h2>Submit Your RFQ or B2B Inquiry</h2>
              <p>
                Whether you are sourcing recurring OEM-grade stampings, requesting custom deep-drawing parts, or onboarding Creative Industries as an approved vendor, share your brief here.
              </p>
              <ul class="rfq-promise-list">
                <li><i class="fas fa-clock" aria-hidden="true"></i> <span><strong>24-Hour Turnaround</strong> — Prompt response from our Faridabad desk during business days.</span></li>
                <li><i class="fas fa-shield-halved" aria-hidden="true"></i> <span><strong>Confidential Review</strong> — Drawings, tolerances, and volume specs remain strictly private.</span></li>
                <li><i class="fas fa-user-tie" aria-hidden="true"></i> <span><strong>Direct Escalation</strong> — Every commercial inquiry is overseen directly by management.</span></li>
                <li><i class="fas fa-paperclip" aria-hidden="true"></i> <span><strong>Have CAD / PDF Drawings?</strong> Email them directly to <a href="mailto:${c.email}" style="text-decoration:underline; color:#FFFFFF;">${c.email}</a> referencing your company name.</span></li>
              </ul>
            </aside>

            <div class="rfq-form-card" id="rfq-form-card">
              <h3>B2B Inquiry / RFQ Form</h3>
              <p>All fields marked with <span style="color:var(--primary-red); font-weight:700;">*</span> are required.</p>
              <form id="b2b-inquiry-form" novalidate>
                <div class="form-row">
                  <div class="form-group">
                    <label for="rfq-name">Full Name <span class="req">*</span></label>
                    <input type="text" class="form-control" id="rfq-name" name="fullName" placeholder="e.g., Rajesh Sharma" required>
                  </div>
                  <div class="form-group">
                    <label for="rfq-company">Company Name <span class="req">*</span></label>
                    <input type="text" class="form-control" id="rfq-company" name="company" placeholder="e.g., Bharat Auto Assemblies Ltd." required>
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label for="rfq-email">Business Email <span class="req">*</span></label>
                    <input type="email" class="form-control" id="rfq-email" name="email" placeholder="procurement@company.com" required>
                  </div>
                  <div class="form-group">
                    <label for="rfq-phone">Phone Number <span class="req">*</span></label>
                    <input type="tel" class="form-control" id="rfq-phone" name="phone" placeholder="+91 98XXX XXXXX" required>
                  </div>
                </div>
                <div class="form-group">
                  <label for="rfq-type">Inquiry Type <span class="req">*</span></label>
                  <select class="form-control" id="rfq-type" name="inquiryType" required>
                    ${db.inquiryTypes
                      .map(
                        (type) =>
                          `<option value="${type}" ${type === preselectedType ? "selected" : ""}>${type}</option>`
                      )
                      .join("")}
                  </select>
                </div>
                <div class="form-group">
                  <label for="rfq-message">Project Details / Message <span class="req">*</span></label>
                  <textarea class="form-control" id="rfq-message" name="message" rows="5" placeholder="Include part description, material grade (e.g., CR4/HSS/GI), thickness, estimated volume, and delivery location..." required>${escapeHtml(prefilledMessage)}</textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-lg" style="width:100%;">
                  <i class="fas fa-paper-plane" aria-hidden="true"></i> Submit B2B Inquiry
                </button>
                <p class="form-note">
                  <i class="fas fa-lock" aria-hidden="true"></i> Your inquiry details are kept strictly confidential and used solely to respond to your request.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Location & Support FAQ -->
      <section class="section section--tinted" id="faq-section">
        <div class="container">
          ${ui.SectionHeader({
            eyebrow: "Location & Support",
            title: "Visit Faridabad Works & Procurement FAQs",
            subtitle: "Find our single-origin manufacturing unit in Sector-23, Faridabad, or review answers to common buyer questions."
          })}
          <div class="location-faq-grid reveal">
            <div class="map-card">
              <div class="map-card-header">
                <div>
                  <h3>Creative Industries — Works</h3>
                  <p>${c.addressLine1}, ${c.addressLine2}, Faridabad – 121005</p>
                </div>
                <a href="${c.mapDirectionsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                  <i class="fas fa-diamond-turn-right" aria-hidden="true"></i> Directions
                </a>
              </div>
              <div class="map-frame-wrap">
                <iframe
                  src="${c.mapEmbedUrl}"
                  title="Creative Industries Faridabad Works Location Map"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  allowfullscreen>
                </iframe>
              </div>
            </div>

            <div class="faq-list" id="faq-list">
              ${db.faqs
                .map(
                  (faq, idx) => `
                <div class="faq-item ${idx === 0 ? "open" : ""}">
                  <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
                    <span>${faq.q}</span>
                    <i class="fas fa-chevron-down" aria-hidden="true"></i>
                  </button>
                  <div class="faq-panel" style="${idx === 0 ? "max-height:260px;" : ""}">
                    <div class="faq-panel-inner">${faq.a}</div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // --- LEGAL / POLICY PAGES (Cleaned for Corporate B2B Context) ---
  function renderShippingPolicy() {
    const c = db.company;
    return `
      ${ui.PageHero({
        eyebrow: "Policies",
        title: "Shipping & Logistics Policy",
        subtitle: "Single-origin dispatch workflows, carrier partnerships, and regional delivery timelines.",
        currentPage: "Shipping & Logistics Policy"
      })}
      <section class="section section--tinted">
        <div class="container">
          <article class="policy-article">
            <p class="policy-meta">Last updated: December 2026 &bull; Applies to all B2B consignments from Faridabad Works.</p>
            <div class="policy-block">
              <h3><i class="fas fa-warehouse" aria-hidden="true"></i> 1. Single-Origin Dispatch</h3>
              <p>All automotive sheet metal stampings, deep drawing components, and custom fabricated assemblies are manufactured and dispatched exclusively from our centralized facility at <strong>${c.fullAddress}</strong>.</p>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-truck-loading" aria-hidden="true"></i> 2. Cargo Logistics &amp; Packaging</h3>
              <p>Consignments are securely packed on reinforced pallets or custom crating with anti-corrosion protection to prevent warping during transit. We coordinate LTL and full flat-bed truck dispatches through established national carriers including <strong>TCI Freight</strong>, <strong>Safexpress</strong>, and <strong>V-Trans</strong>.</p>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-shipping-fast" aria-hidden="true"></i> 3. Standard Transit Timelines</h3>
              <p>Dispatch occurs within 24 hours of order verification for ready-stock/staged production runs. Typical transit SLAs include:</p>
              <ul class="policy-list">
                <li><strong>Faridabad &amp; Delhi-NCR:</strong> 1–2 business days</li>
                <li><strong>North India (Haryana, Punjab, UP, Rajasthan):</strong> 2–4 business days</li>
                <li><strong>Central &amp; West India (Maharashtra, Gujarat, MP):</strong> 4–6 business days</li>
                <li><strong>South &amp; East India (Karnataka, Tamil Nadu, West Bengal):</strong> 5–7 business days</li>
              </ul>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-file-invoice" aria-hidden="true"></i> 4. Freight Terms</h3>
              <p>Freight charges, transit insurance, and unloading obligations are finalized clearly in each proforma quotation or annual rate contract prior to dispatch.</p>
            </div>
          </article>
        </div>
      </section>
    `;
  }

  function renderPrivacyPolicy() {
    const c = db.company;
    return `
      ${ui.PageHero({
        eyebrow: "Policies",
        title: "Privacy Policy",
        subtitle: "How Creative Industries protects corporate buyer information and engineering confidentiality.",
        currentPage: "Privacy Policy"
      })}
      <section class="section section--tinted">
        <div class="container">
          <article class="policy-article">
            <p class="policy-meta">Last updated: December 2026</p>
            <div class="policy-block">
              <h3><i class="fas fa-user-shield" aria-hidden="true"></i> 1. Scope of Protection</h3>
              <p>Creative Industries respects and safeguards the proprietary technical and commercial information shared by our OEM clients, Tier-1 assemblers, procurement teams, and B2B partners.</p>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-file-contract" aria-hidden="true"></i> 2. Information We Receive</h3>
              <p>When submitting an RFQ or inquiry, you may share business contact details including Full Name, Company Name, Business Email, Phone Number, GST/vendor documentation, and engineering specifications. All part drawings and volume forecasts are treated as strictly confidential.</p>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-lock" aria-hidden="true"></i> 3. Use &amp; Non-Disclosure</h3>
              <p>Submitted information is used solely to prepare quotations, coordinate technical reviews, execute vendor onboarding, and communicate dispatch updates. We never sell, rent, or distribute client contact or specification data to third-party brokers.</p>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-phone-alt" aria-hidden="true"></i> 4. Contact &amp; Data Requests</h3>
              <p>For questions regarding confidentiality or data removal, contact the <strong>Creative Industries Desk</strong> at <a href="mailto:${c.email}" style="color:var(--primary-blue); font-weight:600;">${c.email}</a> or <a href="tel:${c.phoneHref}" style="color:var(--primary-blue); font-weight:600;">${c.phoneDisplay}</a>.</p>
            </div>
          </article>
        </div>
      </section>
    `;
  }

  function renderTermsConditions() {
    const c = db.company;
    return `
      ${ui.PageHero({
        eyebrow: "Policies",
        title: "Terms & B2B Conditions",
        subtitle: "Standard manufacturing tolerances, commercial terms, and jurisdiction for B2B engagements.",
        currentPage: "Terms & B2B Conditions"
      })}
      <section class="section section--tinted">
        <div class="container">
          <article class="policy-article">
            <p class="policy-meta">Last updated: December 2026</p>
            <div class="policy-block">
              <h3><i class="fas fa-ruler-combined" aria-hidden="true"></i> 1. Quotations &amp; Fabrication Tolerances</h3>
              <p>Commercial quotations depend on steel coil grades, batch volumes, and prevailing raw material markets. Metal stamping thickness tolerances conform to international <strong>ISO 2768</strong> guidelines (nominal core sheets may deviate by ±0.05 mm unless custom drawing limits are mutually agreed in writing).</p>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-handshake" aria-hidden="true"></i> 2. Commercial &amp; Credit Terms</h3>
              <p>Payment milestones, tooling amortization, and approved credit periods (including Net 30 for verified corporate accounts with active GSTIN) are governed by the respective purchase order or signed supply agreement.</p>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-box-open" aria-hidden="true"></i> 3. Receiving Inspection &amp; Dispute Window</h3>
              <p>Upon delivery, buyers should inspect pallet counts and verify key dimensions. Any transit damage or stamping defect must be reported in writing to <strong>${c.email}</strong> with clear photographs <strong>within 48 hours of receipt</strong> for prompt evaluation and replacement coordination.</p>
            </div>
            <div class="policy-block">
              <h3><i class="fas fa-gavel" aria-hidden="true"></i> 4. Jurisdiction</h3>
              <p>Creative Industries operates from Sector-23, Faridabad, Haryana, India. All B2B transactions, purchase orders, and disputes are subject to the exclusive jurisdiction of the courts in <strong>Faridabad, Haryana, India</strong>.</p>
            </div>
          </article>
        </div>
      </section>
    `;
  }

  // --- INTERACTIONS: CONTACT FORM & FAQ ---
  function bindContactEvents() {
    const form = document.getElementById("b2b-inquiry-form");
    const card = document.getElementById("rfq-form-card");

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        showToast("Please complete all required fields accurately.", "error");
        return;
      }

      const data = {
        fullName: form.fullName.value.trim(),
        company: form.company.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        inquiryType: form.inquiryType.value,
        message: form.message.value.trim()
      };

      const refId = `CI-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
      const mailSubject = encodeURIComponent(`[${data.inquiryType}] ${data.company} — ${refId}`);
      const mailBody = encodeURIComponent(
        `Reference: ${refId}\nFull Name: ${data.fullName}\nCompany: ${data.company}\nEmail: ${data.email}\nPhone: ${data.phone}\nInquiry Type: ${data.inquiryType}\n\nProject Details:\n${data.message}`
      );

      card.innerHTML = `
        <div class="rfq-success-card">
          <div class="rfq-success-icon"><i class="fas fa-check" aria-hidden="true"></i></div>
          <h3>Inquiry Received</h3>
          <span class="rfq-ref-pill">Ref: ${refId}</span>
          <p style="color:var(--text-secondary); max-width:440px; margin:0 auto 1.5rem;">
            Thank you, <strong>${escapeHtml(data.fullName)}</strong>. Our Faridabad engineering and sales desk will respond to <strong>${escapeHtml(data.email)}</strong> within <strong>24 business hours</strong> regarding your <em>${escapeHtml(data.inquiryType)}</em> request.
          </p>
          <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap;">
            <a href="mailto:${db.company.email}?subject=${mailSubject}&body=${mailBody}" class="btn btn-navy">
              <i class="fas fa-envelope" aria-hidden="true"></i> Also Send via Email Client
            </a>
            <button type="button" class="btn btn-outline" id="btn-new-inquiry">
              Submit Another Inquiry
            </button>
          </div>
        </div>
      `;

      showToast("Your B2B inquiry has been logged! Expect a response within 24 hours.", "success");

      document.getElementById("btn-new-inquiry")?.addEventListener("click", () => {
        router(true);
      });
    });

    // Interactive FAQ Accordion
    const faqList = document.getElementById("faq-list");
    faqList?.querySelectorAll(".faq-item").forEach((item) => {
      const btn = item.querySelector(".faq-trigger");
      const panel = item.querySelector(".faq-panel");
      btn?.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        faqList.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
          const p = other.querySelector(".faq-panel");
          if (p) p.style.maxHeight = "";
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --- NAVBAR MOBILE TOGGLE & HEADER SCROLL ---
  function bindHeaderEvents() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const navLinks = document.getElementById("nav-links");

    toggleBtn?.addEventListener("click", () => {
      const expanded = navLinks.classList.toggle("active");
      toggleBtn.setAttribute("aria-expanded", String(expanded));
      toggleBtn.innerHTML = expanded
        ? `<i class="fas fa-times" aria-hidden="true"></i>`
        : `<i class="fas fa-bars" aria-hidden="true"></i>`;
    });

    navLinks?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        toggleBtn?.setAttribute("aria-expanded", "false");
        if (toggleBtn) toggleBtn.innerHTML = `<i class="fas fa-bars" aria-hidden="true"></i>`;
      });
    });
  }

  // --- INTERACTIONS: PRODUCTS, FILTERS & DETAIL MODAL ---
  function ensureProductModalMounted() {
    if (!document.getElementById("product-detail-modal")) {
      document.body.insertAdjacentHTML("beforeend", ui.ProductModalShell());
      const modal = document.getElementById("product-detail-modal");
      const closeBtn = document.getElementById("product-modal-close");

      closeBtn?.addEventListener("click", closeProductModal);
      modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeProductModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && !modal.hidden) {
          closeProductModal();
        }
      });
    }
  }

  function openProductModal(productId) {
    const product = db.products.find((p) => p.id === productId);
    if (!product) return;

    ensureProductModalMounted();
    const modal = document.getElementById("product-detail-modal");
    const content = document.getElementById("product-modal-content");
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="product-modal-grid">
        <div class="product-modal-left">
          <div class="product-modal-visual">
            <div class="product-card-badges">
              <span class="product-cat-badge">${product.category}</span>
              <span class="product-sku-badge">${product.partNumber}</span>
            </div>
            <img src="${product.image}" alt="${product.name} (${product.partNumber})" class="product-modal-img">
          </div>
          <div class="product-modal-highlight-box">
            <div>
              <span class="pmh-label">Vehicle / Platform</span>
              <strong>${product.platform}</strong>
            </div>
            <div>
              <span class="pmh-label">Minimum Order Qty</span>
              <strong>${product.moq}</strong>
            </div>
            <div>
              <span class="pmh-label">Dispatch SLA</span>
              <strong>${product.dispatchSla}</strong>
            </div>
          </div>
        </div>

        <div class="product-modal-right">
          <span class="section-eyebrow" style="margin-bottom:0.4rem;">Part No. ${product.partNumber}</span>
          <h2 id="product-modal-title" class="product-modal-title">${product.name}</h2>
          <p class="product-modal-desc">${product.fullDesc}</p>

          <h3 class="product-modal-subhead">Technical Specifications</h3>
          <div class="product-specs-table">
            <div class="product-spec-cell"><span>Material Grade</span><strong>${product.materialGrade}</strong></div>
            <div class="product-spec-cell"><span>Sheet Thickness</span><strong>${product.thickness}</strong></div>
            <div class="product-spec-cell"><span>Tolerance Class</span><strong>${product.tolerance}</strong></div>
            <div class="product-spec-cell"><span>Surface Finish</span><strong>${product.finish}</strong></div>
            <div class="product-spec-cell"><span>Envelope Dimensions</span><strong>${product.dimensions}</strong></div>
            <div class="product-spec-cell"><span>Approx. Unit Weight</span><strong>${product.weight}</strong></div>
          </div>

          <h3 class="product-modal-subhead">Key Engineering Features</h3>
          <ul class="product-features-list">
            ${product.features.map((f) => `<li><i class="fas fa-check-circle" aria-hidden="true"></i> ${f}</li>`).join("")}
          </ul>

          <div class="service-apps" style="margin-bottom:1.5rem;">
            ${product.applications.map((a) => `<span class="partner-tag"><i class="fas fa-check" aria-hidden="true"></i> ${a}</span>`).join("")}
          </div>

          <div class="product-modal-actions">
            <a href="#/contact?intent=rfq&product=${encodeURIComponent(product.id)}" class="btn btn-primary btn-lg" id="modal-rfq-btn">
              <i class="fas fa-file-signature" aria-hidden="true"></i> Request Quote for This Part
            </a>
            <button type="button" class="btn btn-outline" id="modal-close-secondary">Close</button>
          </div>
        </div>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    document.getElementById("modal-close-secondary")?.addEventListener("click", closeProductModal);
    document.getElementById("modal-rfq-btn")?.addEventListener("click", closeProductModal);
    document.getElementById("product-modal-close")?.focus();
  }

  function closeProductModal() {
    const modal = document.getElementById("product-detail-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function bindProductFilters() {
    // Home page category filter
    const homeGrid = document.getElementById("home-products-grid");
    const homePills = document.querySelectorAll("[data-home-filter]");
    if (homeGrid && homePills.length) {
      homePills.forEach((pill) => {
        pill.addEventListener("click", () => {
          const cat = pill.getAttribute("data-home-filter");
          homePills.forEach((p) => {
            p.classList.toggle("active", p === pill);
            p.setAttribute("aria-selected", String(p === pill));
          });
          const filtered =
            cat === "All"
              ? db.products.filter((p) => p.featured)
              : db.products.filter((p) => p.category === cat);
          homeGrid.innerHTML = filtered.map((p) => ui.ProductCard(p)).join("");
        });
      });
    }

    // Full catalog page filters & search
    const catalogGrid = document.getElementById("catalog-products-grid");
    const catalogPills = document.querySelectorAll("[data-catalog-filter]");
    const searchInput = document.getElementById("catalog-search-input");
    const countRow = document.getElementById("catalog-count-row");
    const emptyState = document.getElementById("catalog-empty-state");

    if (catalogGrid) {
      let activeCat = "All";

      const applyCatalogFilter = () => {
        const q = (searchInput?.value || "").trim().toLowerCase();
        const filtered = db.products.filter((p) => {
          const matchesCat = activeCat === "All" || p.category === activeCat;
          const matchesSearch =
            !q ||
            p.name.toLowerCase().includes(q) ||
            p.partNumber.toLowerCase().includes(q) ||
            p.materialGrade.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.shortDesc.toLowerCase().includes(q);
          return matchesCat && matchesSearch;
        });

        catalogGrid.innerHTML = filtered.map((p) => ui.ProductCard(p)).join("");
        if (countRow) {
          countRow.innerHTML = `Showing <strong>${filtered.length}</strong> of ${db.products.length} sheet metal components`;
        }
        if (emptyState) {
          emptyState.hidden = filtered.length > 0;
        }
      };

      catalogPills.forEach((pill) => {
        pill.addEventListener("click", () => {
          activeCat = pill.getAttribute("data-catalog-filter") || "All";
          catalogPills.forEach((p) => {
            p.classList.toggle("active", p === pill);
            p.setAttribute("aria-selected", String(p === pill));
          });
          applyCatalogFilter();
        });
      });

      searchInput?.addEventListener("input", applyCatalogFilter);
    }
  }

  // --- ROUTER ---
  const routeMap = {
    "/": { render: renderHome, title: "Creative Industries | Precision Automotive Sheet Metal Solutions" },
    "/services": { render: renderServices, title: "Services | Creative Industries" },
    "/products": { render: renderProducts, title: "Products | Creative Industries" },
    "/clients": { render: renderClients, title: "Clients & OEM Partnerships | Creative Industries" },
    "/about": { render: renderAbout, title: "About Us | Creative Industries" },
    "/contact": { render: renderContact, title: "Contact Us & RFQ | Creative Industries" },
    "/shipping-policy": { render: renderShippingPolicy, title: "Shipping & Logistics Policy | Creative Industries" },
    "/privacy-policy": { render: renderPrivacyPolicy, title: "Privacy Policy | Creative Industries" },
    "/terms-conditions": { render: renderTermsConditions, title: "Terms & B2B Conditions | Creative Industries" }
  };

  function parseHash() {
    const raw = (window.location.hash || "#/").replace(/^#/, "");
    const [pathPart, queryPart] = raw.split("?");
    const normalizedPath = pathPart && pathPart.startsWith("/") ? pathPart : `/${pathPart || ""}`;
    const cleanPath = normalizedPath.length > 1 ? normalizedPath.replace(/\/+$/, "") : "/";
    return {
      path: cleanPath,
      params: new URLSearchParams(queryPart || "")
    };
  }

  function router(keepScroll = false) {
    const { path, params } = parseHash();
    const routeEntry = routeMap[path];

    // Redirect legacy routes gracefully
    if (path === "/what-we-do") {
      window.location.hash = "#/services";
      return;
    }
    if (!routeEntry) {
      window.location.hash = "#/";
      return;
    }

    const headerMount = document.getElementById("site-header-mount");
    const footerMount = document.getElementById("site-footer-mount");
    const container = document.getElementById("app-container");
    if (!container) return;

    // Render Navbar with active route highlight
    headerMount.innerHTML = ui.Navbar(path);
    bindHeaderEvents();

    // Render Footer once
    if (!footerMount.innerHTML.trim()) {
      footerMount.innerHTML = ui.Footer();
    }

    // Render View
    document.title = routeEntry.title;
    container.innerHTML = routeEntry.render(params);

    // Post-render bindings
    initCounters();
    initReveal();
    bindProductFilters();
    if (path === "/products" && params.get("product")) {
      openProductModal(params.get("product"));
    }
    if (path === "/contact") {
      bindContactEvents();
      const intent = params.get("intent");
      if (intent === "rfq" || intent === "vendor") {
        setTimeout(() => {
          document.getElementById("rfq-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      } else if (intent === "faq") {
        setTimeout(() => {
          document.getElementById("faq-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      } else if (!keepScroll) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    } else if (!keepScroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  // --- GLOBAL SCROLL HANDLERS ---
  function initGlobalScrollUI() {
    const backToTop = document.getElementById("back-to-top");
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const header = document.getElementById("site-header");
      header?.classList.toggle("scrolled", y > 16);
      backToTop?.classList.toggle("visible", y > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backToTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // --- BOOTSTRAP ---
  function init() {
    document.getElementById("app-container")?.addEventListener("click", (e) => {
      const trigger = e.target.closest(".product-detail-trigger");
      if (trigger) {
        const id = trigger.getAttribute("data-product-id");
        if (id) openProductModal(id);
      }
    });
    window.addEventListener("hashchange", () => router(false));
    router(false);
    initGlobalScrollUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
