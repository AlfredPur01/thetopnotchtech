export interface ServicePage {
  slug: string;
  name: string;
  headline: string;
  problem: string;
  consequences: string;
  solution: string;
  capabilities: string[];
  idealCustomer: string;
  technology: string;
  faqs: [string, string][];
}

export const SERVICE_PAGES: ServicePage[] = [
  {
    "slug": "software-development",
    "name": "Software & Product Engineering",
    "headline": "Build Products That Solve Real Problems and Create Real Value.",
    "problem": "Off-the-shelf tools rarely fit the way your business actually works, and generic software forces your team to adapt to its limitations instead of the other way round.",
    "consequences": "Every workaround costs staff time, data quality and customer experience; as the business grows, those costs compound and switching becomes harder.",
    "solution": "We design and engineer custom software around your business model: discovery, architecture, build, testing and launch, with weekly demonstrations and ownership of agreed assets.",
    "capabilities": [
      "Custom software development",
      "SaaS engineering",
      "MVP development",
      "Enterprise applications",
      "API development",
      "Systems integration",
      "Legacy modernization",
      "Software maintenance",
      "Technical architecture"
    ],
    "idealCustomer": "Founders validating a product, and established businesses whose operations have outgrown spreadsheets and disconnected tools.",
    "technology": "React, Next.js, Node.js, NestJS, Django, Laravel, PostgreSQL, cloud deployment and CI/CD, selected for your requirements rather than fashion.",
    "faqs": [
      [
        "How long does an MVP take?",
        "Focused MVPs typically take several weeks; scope and timeline are established during discovery and agreed before build."
      ],
      [
        "Who owns the code?",
        "Ownership of agreed deliverables and source code is established in the engagement agreement."
      ]
    ]
  },
  {
    "slug": "web-development",
    "name": "Website Development",
    "headline": "Your Website Should Be Working as Hard as Your Business.",
    "problem": "Many business websites look acceptable but fail at their real job: explaining the offer clearly and turning visitors into enquiries.",
    "consequences": "Slow pages, unclear messaging and friction in the journey quietly leak revenue every day, while advertising spend amplifies the leak.",
    "solution": "We build conversion-focused websites with clear messaging architecture, fast performance, technical SEO foundations and analytics, so you can see what is working.",
    "capabilities": [
      "Conversion strategy",
      "Corporate websites",
      "Landing pages",
      "E-commerce",
      "SaaS websites",
      "Performance optimization",
      "Analytics",
      "Technical SEO",
      "CMS integration"
    ],
    "idealCustomer": "Businesses whose website does not reflect their quality, generate qualified enquiries, or support growth campaigns.",
    "technology": "Next.js, modern CMS options, structured metadata, image optimization and analytics instrumentation.",
    "faqs": [
      [
        "Can you redesign our existing website?",
        "Yes. We audit messaging, performance and conversion paths first, then rebuild on a scalable foundation."
      ],
      [
        "What does a website cost?",
        "Our Conversion-Focused Website engagement is $3,500–$9,000 depending on scope; see pricing for detail."
      ]
    ]
  },
  {
    "slug": "mobile-app-development",
    "name": "Mobile Applications",
    "headline": "Put Your Business Where Your Customers Already Are.",
    "problem": "Customers expect fast, reliable mobile experiences; a poor app damages trust faster than having no app at all.",
    "consequences": "Crashes, slow screens and confusing flows drive uninstalls and negative reviews that are expensive to reverse.",
    "solution": "We design and build production-ready iOS and Android applications, cross-platform or native, with secure authentication, payments and store deployment support.",
    "capabilities": [
      "iOS development",
      "Android development",
      "React Native",
      "Expo",
      "Flutter",
      "Native applications",
      "Mobile UX",
      "Payment integrations",
      "App store deployment"
    ],
    "idealCustomer": "Businesses with a proven service or product that customers need on the move, and founders launching mobile-first products.",
    "technology": "React Native, Expo, Flutter, Swift, Kotlin, secure storage, push notifications and store release pipelines.",
    "faqs": [
      [
        "Cross-platform or native?",
        "We recommend based on performance needs, budget and roadmap; many products launch cross-platform and add native where it matters."
      ],
      [
        "Do you handle store submission?",
        "We support app store releases and ongoing maintenance as part of the engagement."
      ]
    ]
  },
  {
    "slug": "product-design",
    "name": "Product Design",
    "headline": "Make Every Interaction More Meaningful.",
    "problem": "Features alone do not create adoption. Confusing journeys and inconsistent interfaces make capable products feel unreliable.",
    "consequences": "Users abandon onboarding, support tickets rise, and engineering time is spent rebuilding flows that design could have resolved early.",
    "solution": "We connect user research, product thinking and interface design into experiences that are intuitive, accessible and aligned with business objectives, supported by scalable design systems.",
    "capabilities": [
      "Product discovery",
      "UX research",
      "UI design",
      "User journeys",
      "Prototyping",
      "Design systems",
      "Usability testing",
      "Accessibility"
    ],
    "idealCustomer": "Product teams preparing a launch, redesign or major feature, and founders who need design before engineering investment.",
    "technology": "Figma, interactive prototypes, design tokens and accessibility checks against WCAG guidance.",
    "faqs": [
      [
        "Do you test with users?",
        "Where appropriate, we run usability testing and translate findings into design improvements."
      ],
      [
        "Can you work with our engineers?",
        "Yes. We collaborate directly with engineering and product management throughout delivery."
      ]
    ]
  },
  {
    "slug": "branding",
    "name": "Brand Strategy",
    "headline": "Become the Brand Your Market Recognizes, Trusts and Chooses.",
    "problem": "In crowded markets, undifferentiated businesses compete on price because customers cannot see why they should choose them.",
    "consequences": "Weak positioning raises acquisition costs, lengthens sales cycles and makes premium pricing hard to defend.",
    "solution": "We define positioning, messaging and visual identity as one system, so every touchpoint communicates the same credible promise.",
    "capabilities": [
      "Brand positioning",
      "Brand strategy",
      "Visual identity",
      "Messaging",
      "Brand guidelines",
      "Creative direction",
      "Rebranding"
    ],
    "idealCustomer": "Founders preparing to launch or raise, and established businesses whose brand no longer matches their ambition.",
    "technology": "Strategy workshops, identity systems, messaging frameworks and practical brand guidelines your team can apply.",
    "faqs": [
      [
        "How long is a brand sprint?",
        "Our Brand Architecture Sprint is $2,500–$5,000 and typically runs two to three weeks."
      ],
      [
        "Do we receive guidelines?",
        "Yes. Deliverables include identity assets and guidelines agreed in scope."
      ]
    ]
  },
  {
    "slug": "digital-marketing",
    "name": "Digital Marketing & Growth",
    "headline": "Turn Market Attention Into Meaningful Business Growth.",
    "problem": "Disconnected campaigns generate activity without a system: traffic that does not convert and reporting that does not explain revenue.",
    "consequences": "Budgets are consumed while competitors with clearer funnels capture the customers you paid to reach.",
    "solution": "We run acquisition as one system: SEO, content, advertising, landing-page conversion and analytics reported against enquiries and sales, not vanity metrics.",
    "capabilities": [
      "Customer acquisition",
      "SEO",
      "Advertising",
      "Content",
      "Conversion optimization",
      "Email marketing",
      "Analytics",
      "Growth strategy"
    ],
    "idealCustomer": "Businesses with a proven offer that need predictable demand, and launches that need an audience from day one.",
    "technology": "Analytics instrumentation, landing-page experimentation, search and paid media tooling selected for your market.",
    "faqs": [
      [
        "Do you guarantee results?",
        "No honest partner can guarantee market outcomes. We agree measurable objectives and report transparently against them."
      ],
      [
        "What is the investment?",
        "Strategic Growth Partnerships run $1,500–$4,000 monthly depending on scope; advertising spend is separate."
      ]
    ]
  },
  {
    "slug": "ai-automation",
    "name": "AI & Automation",
    "headline": "Build a More Intelligent, Efficient and Adaptable Business.",
    "problem": "Teams lose hours to repetitive document handling, data entry, support triage and reporting that intelligent systems can now assist with.",
    "consequences": "Manual processes cap growth: headcount must rise with volume, errors multiply, and response times slip.",
    "solution": "We identify the highest-value automation opportunities first, then build AI workflows with evaluation, guardrails and human review where it matters.",
    "capabilities": [
      "AI integrations",
      "AI-powered applications",
      "Business automation",
      "LLM integrations",
      "RAG systems",
      "Intelligent workflows",
      "Machine learning",
      "AI readiness assessments"
    ],
    "idealCustomer": "Operations-heavy businesses and product teams who want practical AI, not demonstrations.",
    "technology": "LLM APIs, retrieval-augmented generation, embeddings, workflow automation, monitoring and cost controls.",
    "faqs": [
      [
        "Where do we start?",
        "With an AI & Automation Assessment from $2,000, credited toward implementation where agreed."
      ],
      [
        "How do you handle data privacy?",
        "We design safety, privacy and security controls appropriate to your data and regulatory context."
      ]
    ]
  },
  {
    "slug": "cybersecurity",
    "name": "Cybersecurity",
    "headline": "Protect the Business You Are Working to Build.",
    "problem": "Digital growth expands attack surface: applications, cloud accounts, APIs and staff devices all become entry points.",
    "consequences": "A single incident can mean downtime, data loss, regulatory exposure and customer trust that takes years to rebuild.",
    "solution": "We assess and strengthen application, cloud and operational security within clearly authorized engagement boundaries, with prioritized remediation.",
    "capabilities": [
      "Security assessments",
      "Application security",
      "Cloud security",
      "Authorized penetration testing",
      "Security architecture",
      "Security monitoring",
      "Incident readiness",
      "Governance and risk"
    ],
    "idealCustomer": "Businesses handling customer data, payments or critical operations, and product teams preparing for enterprise scrutiny.",
    "technology": "OWASP-aligned testing, cloud identity review, SIEM and monitoring tooling, ISO 27001 and NIST frameworks where relevant.",
    "faqs": [
      [
        "Are assessments authorized?",
        "Always. All security assessment activity operates within clearly established authorization and engagement boundaries."
      ],
      [
        "Do you fix what you find?",
        "We provide remediation recommendations and can support engineering teams through fixes and retesting."
      ]
    ]
  },
  {
    "slug": "data-analytics",
    "name": "Data & Analytics",
    "headline": "Make Better Decisions With the Data Your Business Already Generates.",
    "problem": "Most businesses collect data they cannot use: scattered across tools, inconsistent, and reported too late to act on.",
    "consequences": "Decisions default to opinion, opportunities are spotted after competitors act, and operational problems stay hidden.",
    "solution": "We build reliable data pipelines, dashboards and analytical frameworks that connect metrics to decisions your team actually makes.",
    "capabilities": [
      "Data analytics",
      "Business intelligence",
      "Data engineering",
      "Dashboards",
      "Data visualization",
      "Predictive analytics"
    ],
    "idealCustomer": "Leadership teams who need trustworthy numbers, and product teams who want evidence behind roadmap decisions.",
    "technology": "Python, SQL, modern warehouses, Power BI, Tableau, Looker and reproducible analytical workflows.",
    "faqs": [
      [
        "Our data is messy. Can you still help?",
        "Yes. Data quality and modelling are part of the engagement; we start by auditing sources."
      ],
      [
        "Do you build predictive models?",
        "Where the data supports it, we develop and validate statistical and machine learning models with documented limitations."
      ]
    ]
  },
  {
    "slug": "cloud-devops",
    "name": "Cloud & DevOps",
    "headline": "Build Infrastructure That Supports Growth Instead of Restricting It.",
    "problem": "Fragile deployments, manual releases and unmonitored infrastructure turn every launch into a risk.",
    "consequences": "Downtime, slow recovery and rising cloud bills quietly tax growth and customer confidence.",
    "solution": "We design cloud environments with Infrastructure as Code, CI/CD, observability and disaster-recovery strategies your team can operate.",
    "capabilities": [
      "Cloud infrastructure",
      "DevOps",
      "CI/CD",
      "Infrastructure as Code",
      "Docker",
      "Kubernetes",
      "Observability",
      "Performance optimization"
    ],
    "idealCustomer": "Product teams scaling traffic, reliability requirements or release frequency.",
    "technology": "AWS, Google Cloud, Microsoft Azure, Terraform, Docker, Kubernetes and modern monitoring stacks.",
    "faqs": [
      [
        "Can you reduce our cloud costs?",
        "We audit usage and architecture, then optimize with reliability guardrails; savings depend on current state."
      ],
      [
        "Do you support existing infrastructure?",
        "Yes. We can assess, stabilize and progressively modernize what you already run."
      ]
    ]
  },
  {
    "slug": "technology-consulting",
    "name": "Technology Consulting",
    "headline": "Modernize the Way Your Business Operates.",
    "problem": "Technology decisions made without strategy create expensive rework: tools that do not integrate and systems nobody owns.",
    "consequences": "Each disconnected purchase raises operating cost and makes transformation harder the longer it is postponed.",
    "solution": "We provide technology strategy, architecture assessment and roadmaps that sequence investment against business objectives.",
    "capabilities": [
      "Technology strategy",
      "Digital transformation",
      "Architecture assessments",
      "Operational improvements",
      "Technology roadmaps"
    ],
    "idealCustomer": "Executives planning transformation, founders making foundational stack decisions, and teams inheriting complex systems.",
    "technology": "Architecture reviews, vendor evaluation, roadmap planning and delivery governance.",
    "faqs": [
      [
        "Can you work with our internal team?",
        "Yes. Consulting engagements are designed to strengthen internal capability, not replace it."
      ],
      [
        "What does an assessment produce?",
        "A structured view of current state, risks, options and a prioritized roadmap with investment guidance."
      ]
    ]
  }
];

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}
