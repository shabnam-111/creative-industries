// data.js
// Structured corporate and manufacturing data for Creative Industries

window.CreativeData = {
  company: {
    name: "Creative Industries",
    tagline: "Precision Automotive Sheet Metal Solutions",
    badge: "ISO 9001 Conformant • Faridabad Works",
    proprietor: "Osman",
    addressLine1: "MCF-10659, Gali No. 34",
    addressLine2: "Sanjay Colony, Sector-23",
    cityStatePin: "Faridabad, Haryana – 121005, India",
    fullAddress: "MCF-10659, Gali No. 34, Sanjay Colony, Sector-23, Faridabad, Haryana – 121005, India",
    phoneDisplay: "+91 96505 77466",
    phoneHref: "+919650577466",
    email: "creativeindustries1010@gmail.com",
    workingDays: "Monday – Saturday",
    workingHours: "9:00 AM – 6:00 PM IST",
    sundayNote: "Sunday: Closed",
    experience: "6+ Years",
    mapEmbedUrl: "https://maps.google.com/maps?q=MCF-10659%20Gali%20No.%2034%20Sanjay%20Colony%20Sector%2023%20Faridabad%20121005&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=MCF-10659+Gali+No.+34+Sanjay+Colony+Sector+23+Faridabad+Haryana+121005"
  },

  navLinks: [
    { label: "Home", hash: "#/", route: "/" },
    { label: "What We Do", hash: "#/what-we-do", route: "/what-we-do" },
    { label: "Clients", hash: "#/clients", route: "/clients" },
    { label: "About Us", hash: "#/about", route: "/about" },
    { label: "Contact Us", hash: "#/contact", route: "/contact" }
  ],

  stats: [
    {
      target: 6,
      suffix: "+",
      label: "Years Experience",
      sublabel: "Faridabad manufacturing heritage",
      icon: "fa-industry"
    },
    {
      target: 200,
      suffix: "+",
      label: "Orders Delivered",
      sublabel: "Bulk B2B & OEM consignments",
      icon: "fa-boxes-stacked"
    },
    {
      target: 98,
      suffix: "%",
      label: "On-Time Delivery",
      sublabel: "Consistent schedule adherence",
      icon: "fa-clock"
    },
    {
      target: 24,
      suffix: "-Hr",
      label: "RFQ Response",
      sublabel: "Engineering-backed quotations",
      icon: "fa-file-signature"
    },
    {
      target: 4,
      suffix: "+",
      label: "Major OEM/B2B Partners",
      sublabel: "Tier-1 & national networks",
      icon: "fa-handshake"
    }
  ],

  capabilities: [
    {
      id: "sheet-metal-stamping",
      icon: "fa-layer-group",
      title: "Sheet Metal Stamping",
      shortDesc: "High-speed progressive and blanking press operations delivering repeatable dimensional accuracy across high-volume automotive runs.",
      fullDesc: "Our Faridabad press line produces flat, flanged, embossed, and multi-stage stamped automotive components from 0.8 mm to 3.0 mm steel gauges. Controlled die alignment and in-line checks preserve crisp geometry, burr-free edges, and structural uniformity across every production batch.",
      specs: [
        { label: "Material Grades", value: "CR3, CR4, HSS 340 / 440 / 590" },
        { label: "Sheet Thickness", value: "0.8 mm – 3.0 mm" },
        { label: "Tolerance Class", value: "ISO 2768 (±0.05 mm nominal)" },
        { label: "Key Outputs", value: "Brackets, reinforcement plates, mounting stays, outer skins" }
      ],
      applications: ["Chassis Joinery", "Engine Bay Mounts", "Body-in-White Panels"]
    },
    {
      id: "deep-drawing",
      icon: "fa-shapes",
      title: "Deep Drawing Components",
      shortDesc: "Precision-formed structural housings, pans, and contoured body panels engineered to maintain wall thickness and load integrity.",
      fullDesc: "Using Deep Draw Quality (DDQ) CR4 cold-rolled steel coils and calibrated multi-stage tooling, we form complex three-dimensional geometries free from tearing, wrinkling, or springback distortion. Designed to meet crash-performance and NVH expectations of modern vehicle platforms.",
      specs: [
        { label: "Material Grades", value: "DDQ CR4 Steel, GI Grade 220" },
        { label: "Surface Readiness", value: "Anti-corrosive primer / EDP-ready finish" },
        { label: "Forming Discipline", value: "Controlled draw ratio & die lubrication" },
        { label: "Key Outputs", value: "Wheel housings, radiator supports, floor & cowl contours" }
      ],
      applications: ["Underbody Assemblies", "Cooling Package Frames", "Protective Covers"]
    },
    {
      id: "custom-fabrication",
      icon: "fa-drafting-compass",
      title: "Custom Sizing & Fabrication",
      shortDesc: "Built-to-print sheet metal cutting, trimming, forming, and welded sub-assemblies tailored to OEM drawings and CAD specs.",
      fullDesc: "When standard parts do not fit a specific assembly line or fixture, our engineering desk translates client drawings into custom blank sizes, trimmed profiles, and jig-welded sub-assemblies. Tight edge finishing ensures exact bolt-hole registration and smooth integration at the receiving plant.",
      specs: [
        { label: "Input Formats", value: "2D Engineering Drawings, CAD/DXF & Samples" },
        { label: "Secondary Ops", value: "Laser/die trimming, bending, spot & MIG welding" },
        { label: "Surface Prep", value: "Zinc-phosphate, primer, or oiled coil protection" },
        { label: "Batch Flexibility", value: "Pilot validation lots to recurring bulk schedules" }
      ],
      applications: ["Bespoke Brackets", "Sub-Assembly Kits", "Industrial Enclosures"]
    },
    {
      id: "oem-spare-parts",
      icon: "fa-cogs",
      title: "OEM-Compatible Spare Parts",
      shortDesc: "Direct-fit body panels, structural cross members, and service spares engineered to match factory assembly points and line margins.",
      fullDesc: "We manufacture dependable aftermarket and service-line sheet metal replacements mirroring OEM dimensional profiles—supporting both Tier-1 supply pipelines and national B2B industrial procurement platforms with verified tensile performance and protective palletized packaging.",
      specs: [
        { label: "Compatibility", value: "Passenger, SUV, commercial & two-wheeler lines" },
        { label: "Fitment Standard", value: "Factory mounting points & clean panel gaps" },
        { label: "Coatings Available", value: "Primer coated, hot-dip GI, EDP black" },
        { label: "Fulfillment", value: "Single-origin Faridabad Works quality release" }
      ],
      applications: ["Door, Hood & Fender Panels", "Cross Members & Sills", "Battery Trays"]
    }
  ],

  whyChoose: [
    {
      icon: "fa-award",
      title: "Premium Quality",
      desc: "All stampings and drawn components strictly conform to ISO 9001 quality systems and OEM load tolerances for dependable structural performance."
    },
    {
      icon: "fa-warehouse",
      title: "Large Raw Material Inventory",
      desc: "Strategic reserves of cold-rolled, deep-draw, high-strength, and galvanized steel sheet coils keep high-volume production schedules uninterrupted."
    },
    {
      icon: "fa-car-side",
      title: "OEM Compatibility",
      desc: "Engineered to match standard vehicle mounting geometry, panel margins, and bolt-hole alignment for seamless line or aftermarket integration."
    },
    {
      icon: "fa-bolt",
      title: "Fast 24-Hr Dispatch",
      desc: "Streamlined packing and dispatch staging from our Faridabad works ensures verified consignments are loaded within 24 hours of order clearance."
    },
    {
      icon: "fa-route",
      title: "Nationwide Logistics",
      desc: "Established partnerships with leading national freight carriers deliver palletized cargo directly to OEM plants, depots, and warehouses across India."
    },
    {
      icon: "fa-shield-halved",
      title: "Zero-Defect Trust",
      desc: "Multi-stage dimensional checks, material grade verification, and transparent accountability earn long-term repeat business from Tier-1 procurement teams."
    }
  ],

  processSteps: [
    {
      step: "01",
      icon: "fa-file-invoice",
      title: "RFQ & Engineering Review",
      desc: "Share drawings, specs, or annual volume targets. Our desk reviews tolerances, steel grades, and tooling to return a structured quote within 24 hours."
    },
    {
      step: "02",
      icon: "fa-cubes",
      title: "Raw Material & Tooling",
      desc: "Verified CR3, CR4, HSS, or GI sheet coils are staged from in-house inventory and paired with calibrated stamping or deep-draw die setups."
    },
    {
      step: "03",
      icon: "fa-microscope",
      title: "Precision Stamping & QC",
      desc: "Parts undergo progressive pressing, edge trimming, and ISO 9001/2768 dimensional, gauge-thickness, and surface inspection before release."
    },
    {
      step: "04",
      icon: "fa-truck-fast",
      title: "Nationwide Freight Dispatch",
      desc: "Approved batches are anti-rust protected, palletized or crated to prevent warping, and dispatched pan-India via national LTL/FTL cargo partners."
    }
  ],

  industries: [
    {
      icon: "fa-car",
      title: "Automotive OEMs",
      desc: "Precision-pressed body skins, structural reinforcements, and assembly-ready steel brackets engineered for passenger and utility vehicle lines."
    },
    {
      icon: "fa-sitemap",
      title: "Tier-1 Assemblies",
      desc: "High-consistency stamped sub-components and welded mounting frames delivered on reliable schedules to feed integrated manufacturing cells."
    },
    {
      icon: "fa-motorcycle",
      title: "Commercial & Two-Wheeler Manufacturing",
      desc: "Heavy-gauge chassis joinery, cross members, battery trays, and high-volume stamped guards built for continuous road and fleet durability."
    },
    {
      icon: "fa-network-wired",
      title: "Industrial Procurement Networks",
      desc: "Scalable bulk supply, transparent documentation, and pan-India dispatch support for enterprise sourcing platforms and regional distribution hubs."
    }
  ],

  materialGrades: [
    {
      grade: "CR3 Steel",
      type: "Cold Rolled Steel",
      thickness: "0.8 mm – 1.2 mm",
      strength: "Formable structural finish",
      typicalUse: "Fenders, quarter panels, inner wheel housings"
    },
    {
      grade: "CR4 / DDQ Steel",
      type: "Deep Draw Quality",
      thickness: "0.8 mm – 1.2 mm",
      strength: "Superior elongation & drawability",
      typicalUse: "Door outer panels, bonnets, tailgates, cowls"
    },
    {
      grade: "HSS 340 / 440 / 590",
      type: "High Strength Steel",
      thickness: "1.5 mm – 3.0 mm",
      strength: "High tensile & fatigue resistance",
      typicalUse: "Floor panels, radiator supports, cross members, brackets"
    },
    {
      grade: "GI Grade 220",
      type: "Hot-Dip Galvanized",
      thickness: "1.2 mm – 2.0 mm",
      strength: "Enhanced corrosion protection",
      typicalUse: "Battery trays, underbody shields, industrial mounts"
    }
  ],

  qualityCheckpoints: [
    {
      icon: "fa-vial-circle-check",
      title: "Incoming Coil Verification",
      desc: "Every raw steel lot is checked for thickness gauge, grade certification, tensile behavior, and surface cleanliness before entering the press line."
    },
    {
      icon: "fa-ruler-combined",
      title: "ISO 2768 Dimensional Tolerance",
      desc: "Critical bends, hole pitches, and nominal core thicknesses are verified against ±0.05 mm standard stamping guidelines using calibrated gauges and fixtures."
    },
    {
      icon: "fa-weight-hanging",
      title: "Load & Fitment Integrity",
      desc: "Structural brackets, sills, and cross members are validated for weld penetration, burr-free edges, and repeatable mounting alignment."
    },
    {
      icon: "fa-clipboard-check",
      title: "Pre-Dispatch Lot Release",
      desc: "100% batch-count reconciliation, visual defect screening, and protective corrosion treatment are signed off prior to palletization and dispatch."
    }
  ],

  logisticsHighlights: [
    {
      icon: "fa-layer-group",
      title: "Strategic Raw Sheet Roll Stock",
      desc: "Maintaining ready CR3, CR4, HSS, and GI coil reserves at our Faridabad works minimizes lead-time volatility from mill fluctuations."
    },
    {
      icon: "fa-stopwatch",
      title: "24-Hour Dispatch Workflow",
      desc: "Upon proforma confirmation and final lot clearance, pre-staged orders are weighed, documented, and loaded onto freight carriers within 24 hours."
    },
    {
      icon: "fa-box-open",
      title: "Anti-Warp Industrial Packaging",
      desc: "Precision sheet metal panels are stacked on reinforced pallets or custom crates with edge protection to eliminate transit deformation."
    },
    {
      icon: "fa-truck-moving",
      title: "National Cargo Partnerships",
      desc: "Integrated LTL and full flat-bed truck dispatch with TCI Freight, Safexpress, and V-Trans ensures dependable plant-to-plant delivery."
    }
  ],

  transitSlas: [
    { region: "Faridabad & Delhi-NCR", transit: "1–2 Business Days", mode: "Dedicated Local Fleet / FTL" },
    { region: "North India (Haryana, Punjab, UP, Rajasthan)", transit: "2–4 Business Days", mode: "LTL / Express Cargo" },
    { region: "Central & West India (Maharashtra, Gujarat, MP)", transit: "4–6 Business Days", mode: "National Freight Carriers" },
    { region: "South & East India (Karnataka, TN, West Bengal)", transit: "5–7 Business Days", mode: "Palletized Long-Haul Cargo" }
  ],

  clients: [
    {
      id: "moglix",
      name: "Moglix",
      sector: "Enterprise B2B Industrial Procurement",
      relationship: "Industrial Supply Partner",
      summary: "Supporting high-frequency bulk orders and reliable fulfillment workflows across industrial and automotive maintenance procurement channels.",
      highlights: ["Recurring B2B Fulfillment", "Verified Documentation", "24-Hr RFQ Turnaround"]
    },
    {
      id: "hero-motocorp",
      name: "Hero MotoCorp (Faridabad)",
      sector: "Two-Wheeler Automotive OEM",
      relationship: "Faridabad Regional Supply",
      summary: "Proximity-aligned sheet metal manufacturing supporting strict repeatability, disciplined batch quality, and rapid plant-zone turnaround.",
      highlights: ["High-Volume Stamping", "Local NCR Advantage", "ISO 9001 Conformance"]
    },
    {
      id: "maruti-suzuki",
      name: "Maruti Suzuki",
      sector: "Passenger Vehicle Automotive OEM",
      relationship: "Vendor Ecosystem Partner",
      summary: "Delivering precision-grade pressed panels and structural brackets engineered for exact tensile integrity, coating readiness, and clean line fitment.",
      highlights: ["CR3/CR4 & HSS Grades", "Tight Panel Tolerances", "Consistent Schedule SLA"]
    },
    {
      id: "mahindra",
      name: "Mahindra & Mahindra",
      sector: "SUV, Commercial & Mobility OEM",
      relationship: "Automotive Component Supply",
      summary: "Manufacturing heavy-gauge reinforcements, deep-drawn elements, and load-bearing steel parts suited to rugged commercial and utility platforms.",
      highlights: ["Heavy-Gauge Pressing", "Load Tolerance Checks", "Palletized Pan-India Dispatch"]
    }
  ],

  testimonials: [
    {
      quote: "Creative Industries has been a dependable stampings vendor across our industrial procurement operations. Their quality consistency and on-time dispatches help keep schedules predictable.",
      author: "Head of Procurement",
      org: "Moglix Industrial",
      accent: "blue"
    },
    {
      quote: "Strong material grade discipline and reliable dimensional accuracy. The stamped panels and structural brackets consistently meet our tensile and coating readiness standards.",
      author: "Operations Lead",
      org: "Maruti Suzuki Faridabad Vendor Node",
      accent: "red"
    }
  ],

  procurementSlas: [
    {
      metric: "98%",
      title: "On-Time Delivery SLA",
      desc: "Proactive raw coil planning and single-origin dispatch control keep plant assembly lines and regional warehouses supplied on schedule."
    },
    {
      metric: "24 Hrs",
      title: "RFQ Quotation Turnaround",
      desc: "Every corporate inquiry, BOQ, or technical drawing receives an engineering-reviewed commercial response within one business day."
    },
    {
      metric: "ISO 9001",
      title: "Verified Quality Documentation",
      desc: "Traceable material grade alignment (CR3/CR4/HSS/GI), ISO 2768 dimensional control, and batch-level visual inspection before dispatch."
    },
    {
      metric: "Bulk Ready",
      title: "Scalable Production Volume",
      desc: "From pilot validation lots to recurring monthly schedules, our Faridabad press line scales smoothly to match procurement demand."
    }
  ],

  onboardingSteps: [
    {
      step: "01",
      title: "Share Vendor Pack & RFQ",
      desc: "Submit part specifications, annual volume projections, GST details, and compliance requirements through our inquiry form or email."
    },
    {
      step: "02",
      title: "Technical Alignment & Sampling",
      desc: "Our proprietor and engineering team review drawings, confirm tooling and material grades, and align on tolerance benchmarks."
    },
    {
      step: "03",
      title: "Commercial Onboarding & Supply",
      desc: "Finalize lead times, dispatch SLAs, and palletization specs—followed by predictable recurring production and direct freight coordination."
    }
  ],

  aboutValues: [
    {
      icon: "fa-bullseye",
      title: "Our Mission",
      accent: "blue",
      desc: "To engineer high-integrity automotive sheet metal components conforming to strict ISO 9001 quality systems and load tolerances, while upholding 24-hour RFQ responsiveness that keeps every partner's production line moving smoothly."
    },
    {
      icon: "fa-eye",
      title: "Our Vision",
      accent: "red",
      desc: "To be India's most trusted single-origin sheet metal stamping and fabrication partner—combining Tier-1 engineering discipline, agile bulk fulfillment, and transparent B2B accountability."
    }
  ],

  facilityHighlights: [
    {
      icon: "fa-hammer",
      title: "Stamping & Press Infrastructure",
      desc: "Equipped for progressive sheet metal stamping, blanking, deep drawing, and heavy-gauge bracket forming from 0.8 mm to 3.0 mm steel."
    },
    {
      icon: "fa-cut",
      title: "Precision Trimming & Fabrication",
      desc: "Clean edge trimming, bending, and jig-controlled spot/MIG welding operations that ensure exact OEM mounting alignment and clean panel gaps."
    },
    {
      icon: "fa-cubes",
      title: "In-House Raw Coil Readiness",
      desc: "Centralized Faridabad works stock of CR3, CR4 (DDQ), HSS 340/440/590, and GI 220 steel sheets minimizes lead time and protects batch consistency."
    },
    {
      icon: "fa-users-cog",
      title: "Skilled Fabrication Team",
      desc: "Hands-on machine operators, tooling specialists, and inspection leads executing zero-defect checks at every stage from blanking to dispatch."
    }
  ],

  leadershipPillars: [
    {
      icon: "fa-user-check",
      title: "Direct Proprietor Accountability",
      desc: "Led directly by Proprietor Osman, procurement teams get clear escalation paths, rapid approvals, and ownership on every commitment."
    },
    {
      icon: "fa-comments",
      title: "Transparent B2B Communication",
      desc: "Straightforward lead times, proactive material-market updates, and accurate dispatch tracking—no surprises between PO and delivery."
    },
    {
      icon: "fa-flag",
      title: "Made in India Manufacturing Pride",
      desc: "Rooted in Faridabad's renowned automotive industrial belt, delivering reliable domestic sheet metal excellence to India's leading mobility brands."
    }
  ],

  inquiryTypes: [
    "RFQ / Bulk Order",
    "Vendor Onboarding",
    "Technical Support",
    "General Inquiry"
  ],

  faqs: [
    {
      q: "What are your typical Minimum Order Quantities (MOQs)?",
      a: "MOQs depend on component geometry, steel gauge, and whether existing or custom tooling is required. Small structural brackets and plates typically start from 20–50 pieces, while larger stamped body panels and custom OEM schedules are quoted flexibly based on batch economics."
    },
    {
      q: "How fast can you dispatch confirmed orders?",
      a: "For components supported by ready raw coil inventory and active tooling, dispatch from our Faridabad works occurs within 24 hours of proforma confirmation. Regional transit is 1–2 business days for Delhi-NCR, 2–4 days across North India, and 4–7 days pan-India via TCI Freight, Safexpress, or V-Trans."
    },
    {
      q: "Are your manufacturing processes ISO 9001 conformant?",
      a: "Yes. Our stamping, drawing, and fabrication workflows conform to ISO 9001 quality management principles and ISO 2768 dimensional tolerance guidelines (±0.05 mm nominal core thickness), with incoming steel grade verification and pre-dispatch inspection on every lot."
    },
    {
      q: "What is your RFQ turnaround time, and what details should we include?",
      a: "We commit to a 24-hour RFQ response during business days (Monday–Saturday, 9:00 AM–6:00 PM IST). To help our engineers quote accurately, share part names or drawings, material grade/thickness if known, estimated order quantities, and your delivery plant location."
    }
  ]
};
