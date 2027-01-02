export interface AcquisitionPage { slug: string; headline: string; intro: string; cta: string; problems: string[]; approach: string[] }
export interface IndustryPage { slug: string; headline: string; intro: string; capabilities: string[] }
export interface CountryPage {
  slug: string;
  name: string;
  intro: string;
  overlap: string;
  pricing: string;
  focus: string[];
  faq: [string, string][];
}

export const ACQUISITION_PAGES: AcquisitionPage[] = [
  {
    "slug": "switch-your-technology-partner",
    "headline": "Outgrown Your Current Digital Agency?",
    "intro": "If missed deadlines, unclear communication, technical limitations or fragmented execution are slowing your business down, it may be time to reassess your technology partnership. We help businesses evaluate their existing digital infrastructure and establish a clearer path forward.",
    "cta": "Request a Technology Partnership Assessment",
    "problems": [
      "Missed deadlines and unclear communication",
      "Fragmented execution across disconnected vendors",
      "Technical limitations blocking your roadmap",
      "No clear ownership of code, data or design assets"
    ],
    "approach": [
      "Technology and vendor assessment",
      "Transition planning with continuity protection",
      "Existing project handover",
      "Ownership and access verification"
    ]
  },
  {
    "slug": "rescue-your-software-project",
    "headline": "Your Software Project Doesn't Have to End Where It Stalled.",
    "intro": "Incomplete development, missed milestones and unmaintainable architecture do not have to mean starting again. We assess what exists, what can be recovered, and what a realistic path to launch looks like. We do not promise every project can be recovered; we promise an honest assessment.",
    "cta": "Request a Project Recovery Assessment",
    "problems": [
      "Incomplete development and missed milestones",
      "Technical debt and unmaintainable architecture",
      "Poor documentation and unclear requirements",
      "Performance and reliability problems"
    ],
    "approach": [
      "Initial technical assessment",
      "Recovery plan scoped to reality",
      "Stabilization before new features",
      "Transparent milestones and demos"
    ]
  },
  {
    "slug": "replace-your-development-agency",
    "headline": "Replacing Your Development Agency Without Losing Momentum.",
    "intro": "Changing partners feels risky when your product, code and knowledge sit with the incumbent. A structured transition protects continuity while you move to a partner aligned with your next stage.",
    "cta": "Request a Transition Assessment",
    "problems": [
      "Knowledge concentrated with the current agency",
      "Fear of downtime or lost work during transition",
      "Unclear asset ownership and access",
      "Declining quality or responsiveness"
    ],
    "approach": [
      "Asset and access audit",
      "Handover and documentation plan",
      "Parallel-run transition where appropriate",
      "Ownership transfer verification"
    ]
  },
  {
    "slug": "website-conversion-audit",
    "headline": "Your Website Could Be Costing You Business Opportunities.",
    "intro": "Ineffective messaging, customer journey friction, slow performance and unclear calls to action may be quietly reducing the enquiries your website should generate.",
    "cta": "Request Your Website Performance Assessment",
    "problems": [
      "Visitors who do not understand the offer quickly",
      "Friction between landing and enquiry",
      "Slow pages and poor mobile experience",
      "No analytics to show where prospects drop off"
    ],
    "approach": [
      "Messaging and journey review",
      "Performance and technical SEO checks",
      "Conversion path analysis",
      "Prioritized improvement roadmap"
    ]
  },
  {
    "slug": "modernize-your-existing-software",
    "headline": "Modernize the Software Your Business Depends On.",
    "intro": "Legacy systems that once served you well can become the ceiling on growth: hard to change, expensive to run, risky to touch.",
    "cta": "Request a Modernization Assessment",
    "problems": [
      "Changes take longer every quarter",
      "Integrations are brittle or impossible",
      "Security and compliance exposure grows",
      "Key knowledge sits with one or two people"
    ],
    "approach": [
      "Architecture and risk assessment",
      "Incremental modernization roadmap",
      "Data migration planning",
      "Team enablement and documentation"
    ]
  },
  {
    "slug": "extend-your-engineering-team",
    "headline": "More Engineering Capacity. Less Operational Complexity.",
    "intro": "Product roadmap delays, hiring challenges and specialist skill shortages do not have to stall delivery. Add senior specialists who integrate into your process and roadmap.",
    "cta": "Discuss Your Engineering Needs",
    "problems": [
      "Roadmap delays from limited bandwidth",
      "Specialist skills missing in-house",
      "Hiring timelines that miss market windows",
      "Quality suffering under delivery pressure"
    ],
    "approach": [
      "Dedicated specialists matched to your stack",
      "Integration into your tools and standups",
      "Structured communication and demos",
      "Scale capacity up or down monthly"
    ]
  },
  {
    "slug": "startup-technology-partner",
    "headline": "A Technology Partner for the Company You Are Building.",
    "intro": "Founders need more than developers for hire: product judgment, architecture that survives growth, and honest guidance on what to build first.",
    "cta": "Book a Founder Strategy Call",
    "problems": [
      "Uncertain what to build first",
      "Technical decisions with long-term consequences",
      "Limited budget that must produce learning",
      "Investor scrutiny of product and technology"
    ],
    "approach": [
      "MVP scoping and validation support",
      "Senior product and engineering leadership",
      "Weekly demos and transparent scope",
      "Architecture that scales beyond launch"
    ]
  },
  {
    "slug": "fractional-technology-team",
    "headline": "A Senior Technology Team, Without Building One From Scratch.",
    "intro": "Access product, design and engineering leadership on a fractional basis: the capability of a technology department, structured around your stage and budget.",
    "cta": "Discuss a Fractional Team",
    "problems": [
      "No senior technology leadership in-house",
      "Projects stalling between freelancers",
      "Hiring a full team is premature",
      "Decisions need experienced technical judgment"
    ],
    "approach": [
      "Fractional product and engineering leadership",
      "Defined monthly capacity and priorities",
      "Governance, reporting and demos",
      "Path to hiring your own team when ready"
    ]
  },
  {
    "slug": "agency-alternatives",
    "headline": "Choosing the Right Technology Partner: An Honest Comparison.",
    "intro": "Integrated partnerships, dedicated teams, in-house hiring and task-based outsourcing each suit different situations. We help you evaluate the options against your objectives, without disparaging competitors.",
    "cta": "Request a Partner Assessment",
    "problems": [
      "Unclear which delivery model fits your stage",
      "Quotes that cannot be compared like for like",
      "Hidden costs in fragmented vendor arrangements",
      "Risk of lock-in without asset ownership"
    ],
    "approach": [
      "Delivery-model comparison framework",
      "Total-cost and risk evaluation",
      "Ownership and exit considerations",
      "Recommendation grounded in your objectives"
    ]
  }
];

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    "slug": "saas",
    "headline": "From Product Concept to Scalable SaaS Business",
    "intro": "SaaS founders face validation, architecture and retention challenges simultaneously. We help design, build and scale subscription products with the foundations enterprise customers expect.",
    "capabilities": [
      "Multi-tenant architecture",
      "Subscription billing and onboarding",
      "Analytics and retention instrumentation",
      "Security and compliance readiness"
    ]
  },
  {
    "slug": "fintech",
    "headline": "Engineer Financial Products Built Around Trust and Reliability",
    "intro": "Financial products demand correctness, security and auditability. We build with those constraints from the first architecture decision, without claiming regulatory certifications we do not hold.",
    "capabilities": [
      "Secure authentication and access control",
      "Transaction integrity and audit trails",
      "KYC and payment integrations",
      "Data protection by design"
    ]
  },
  {
    "slug": "healthcare",
    "headline": "Build More Connected and Accessible Healthcare Experiences",
    "intro": "Healthcare technology must respect privacy, accessibility and clinical workflows. We design connected experiences with data protection as a first principle.",
    "capabilities": [
      "Patient and provider portals",
      "Appointment and workflow systems",
      "Privacy-conscious data handling",
      "Accessible interfaces"
    ]
  },
  {
    "slug": "logistics",
    "headline": "Digitize Operations. Reduce Complexity. Move Business Forward.",
    "intro": "Logistics businesses run on coordination. We build systems that make fleet, warehouse and delivery operations visible and manageable.",
    "capabilities": [
      "Shipment and fleet tracking",
      "Warehouse and inventory systems",
      "Customer notifications and portals",
      "Operational dashboards"
    ]
  },
  {
    "slug": "education",
    "headline": "Build Digital Learning Experiences That Improve Access",
    "intro": "Educational institutions and EdTech founders need platforms learners actually complete. We build learning experiences with progress, assessment and administration built in.",
    "capabilities": [
      "Learning management systems",
      "Course and cohort management",
      "Assessment and progress tracking",
      "Accessible, mobile-friendly learning"
    ]
  },
  {
    "slug": "ecommerce",
    "headline": "Transform Your Digital Store Into a Stronger Sales Channel",
    "intro": "An online store is a sales system, not a catalogue. We optimize product discovery, checkout and retention so traffic becomes revenue.",
    "capabilities": [
      "Conversion-focused storefronts",
      "Checkout and payment optimization",
      "Inventory and order systems",
      "Retention and email automation"
    ]
  },
  {
    "slug": "real-estate",
    "headline": "Connect Property Discovery With Qualified Business Opportunities",
    "intro": "Property platforms succeed when discovery is effortless and enquiries are qualified. We build search, listing and lead systems for agencies and platforms.",
    "capabilities": [
      "Property search and filtering",
      "Listing management",
      "Lead capture and qualification",
      "Viewing scheduling"
    ]
  },
  {
    "slug": "professional-services",
    "headline": "Turn Your Digital Presence Into Your Strongest Business Development Asset",
    "intro": "Professional firms win on credibility. We build websites and content systems that demonstrate expertise and convert reputation into enquiries.",
    "capabilities": [
      "Authority-focused websites",
      "Insight and content platforms",
      "Consultation booking flows",
      "CRM-connected enquiry handling"
    ]
  },
  {
    "slug": "creators",
    "headline": "Turn Your Audience Into a Business You Own",
    "intro": "Rented audiences are fragile. We help creators build owned websites, membership platforms and digital product sales that reduce dependence on third-party platforms.",
    "capabilities": [
      "Owned websites and email audiences",
      "Membership platforms",
      "Digital product sales",
      "Community platforms",
      "Monetization systems"
    ]
  },
  {
    "slug": "enterprise",
    "headline": "Modernize Your Technology Without Losing Sight of Your Business",
    "intro": "Enterprise transformation fails when technology outruns the organization. We sequence modernization around operations, governance and measurable outcomes.",
    "capabilities": [
      "Legacy modernization",
      "Systems integration",
      "Data and reporting platforms",
      "Security and governance alignment"
    ]
  }
];

export const COUNTRY_PAGES: CountryPage[] = [
  {
    "slug": "us",
    "name": "United States",
    "intro": "US founders and businesses get senior-led product engineering with US-East morning overlap, milestone-based delivery and full ownership of agreed assets. Pricing is in USD as published.",
    "overlap": "US Eastern mornings overlap our afternoon; Pacific teams use scheduled demos and async written updates.",
    "pricing": "Published USD packages apply as listed; milestone payments, no surprise currency conversion.",
    "focus": ["SaaS and MVP engineering for funded founders", "Dedicated product engineering pods", "Website conversion for service businesses"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  },
  {
    "slug": "uk",
    "name": "United Kingdom",
    "intro": "UK businesses get a full working-day overlap from Nigeria (WAT), structured communication and transparent USD pricing, with invoicing currency agreed upfront.",
    "overlap": "Nigeria (WAT) is one hour ahead of London in winter and aligned in summer, giving a near-full shared working day.",
    "pricing": "USD packages published; invoicing currency agreed before engagement starts.",
    "focus": ["Product engineering for growing SMEs", "Brand and website repositioning", "AI automation for operations teams"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  },
  {
    "slug": "ca",
    "name": "Canada",
    "intro": "Canadian teams get structured async updates, scheduled overlap for key meetings, and milestone-based delivery with clear documentation.",
    "overlap": "Eastern Canada overlaps our late afternoon; western provinces rely on structured async updates and booked overlap windows.",
    "pricing": "USD packages published; invoicing currency agreed upfront.",
    "focus": ["SaaS product development", "Dedicated engineering capacity", "Digital transformation for established businesses"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  },
  {
    "slug": "au",
    "name": "Australia",
    "intro": "Australian businesses get disciplined async delivery: written updates, recorded demos and agreed response windows that respect the time difference.",
    "overlap": "The time difference is used deliberately: briefs land before our day starts, demos and written updates are waiting when yours does.",
    "pricing": "USD packages published; milestone schedule agreed around your business hours.",
    "focus": ["Async-first product engineering", "E-commerce and conversion websites", "Mobile applications"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  },
  {
    "slug": "nl",
    "name": "Netherlands",
    "intro": "Netherlands businesses get full working-day overlap, English-language delivery and transparent engagement terms.",
    "overlap": "Amsterdam and Osogbo share the same working day for most of the year, so stand-ups and reviews happen live.",
    "pricing": "USD packages published; invoicing currency agreed upfront.",
    "focus": ["Software and platform engineering", "Product design systems", "Cybersecurity and cloud"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  },
  {
    "slug": "ng",
    "name": "Nigeria",
    "intro": "Nigerian businesses work with a home-grown team in Osogbo, Osun State, with locally scoped engagements available alongside our international packages.",
    "overlap": "We are based in Osogbo, Osun State, working in the same time zone and business context as Nigerian clients.",
    "pricing": "Locally scoped Nigerian engagements are available alongside international USD packages; scope and investment agreed before work begins.",
    "focus": ["Websites and web applications for Nigerian businesses", "Mobile applications", "Business automation and digital growth"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  },
  {
    "slug": "gh",
    "name": "Ghana",
    "intro": "Ghanaian businesses get near-identical time zones, regional market understanding and locally scoped engagement options.",
    "overlap": "Accra is one hour behind Osogbo, giving a full shared working day and close regional market understanding.",
    "pricing": "Locally scoped African engagements available; investment agreed before work begins.",
    "focus": ["Digital platforms for growing businesses", "E-commerce and payments-ready websites", "Brand strategy and growth"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  },
  {
    "slug": "za",
    "name": "South Africa",
    "intro": "South African businesses get strong time-zone overlap and senior engineering capacity, with data-protection considerations addressed in engagement terms.",
    "overlap": "Johannesburg is one hour ahead of Osogbo, with strong overlap for live collaboration.",
    "pricing": "USD packages published, with locally scoped African engagements where appropriate; data-protection terms addressed in the engagement agreement.",
    "focus": ["Enterprise software and modernization", "Data analytics and dashboards", "Cybersecurity"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  },
  {
    "slug": "rw",
    "name": "Rwanda",
    "intro": "Rwandan businesses and founders get a technology partner aligned with East African growth ambitions and structured remote delivery.",
    "overlap": "Kigali is one hour ahead of Osogbo, aligning working days for East African founders and institutions.",
    "pricing": "Locally scoped African engagements available alongside USD packages.",
    "focus": ["Startup product engineering", "Digital platforms for institutions", "AI and automation"],
    "faq": [
      ["Do you have an office here?", "No. Topnotch Tech Innovations Limited is based in Osogbo, Osun State, Nigeria, and delivers remotely with structured communication. We do not claim a physical office in your country."],
      ["How do payments work?", "Project engagements use milestone-based payments tied to demonstrated progress; the investment and currency are agreed in writing before work begins."],
      ["Who owns the work?", "Ownership of agreed project assets, source code and design files is established in the engagement agreement."]
    ]
  }
];
