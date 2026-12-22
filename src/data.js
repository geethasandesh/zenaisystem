export const brand = {
  name: "Zen AI System",
};

export const pageImages = {
  home: { src: "/images/earth.jpg", alt: "Earth at night with city lights across the globe" },
  about: { src: "/images/workshop.jpg", alt: "Team planning a digital program with sticky notes and laptops" },
  services: { src: "/images/servers.jpg", alt: "Server racks with network cabling in a data center" },
  industries: { src: "/images/circuit.jpg", alt: "Close-up of a circuit board and processor" },
  clients: { src: "/images/meeting.jpg", alt: "People collaborating around a table with laptops" },
  careers: { src: "/images/collab.jpg", alt: "Engineers collaborating around laptops in a shared workspace" },
  products: { src: "/images/dashboard.jpg", alt: "Analytics dashboard on a laptop screen" },
  contact: { src: "/images/office.jpg", alt: "Modern office corridor with glass meeting rooms" },
  studio: { src: "/images/ai.jpg", alt: "Abstract artificial intelligence visualization" },
  code: { src: "/images/code.jpg", alt: "Laptop showing application source code" },
  developer: { src: "/images/developer.jpg", alt: "Close-up of application source code on a screen" },
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services", children: true },
  { to: "/industries", label: "Industries" },
  { to: "/clients", label: "Clients" },
  { to: "/careers", label: "Careers" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact Us" },
];

export const services = [
  {
    slug: "consulting",
    title: "Consulting",
    headline: "Shape resilient strategies and operating models.",
    image: "/images/workshop.jpg",
    imageAlt: "Team planning a digital program with sticky notes and laptops",
    summary:
      "Strategists, data scientists, and product leaders craft roadmaps, investment cases, and responsible AI guardrails.",
    points: [
      "Enterprise assessments and value models",
      "Customer and employee journey redesign",
      "Responsible AI playbooks and policy design",
    ],
    offerings: [
      {
        title: "Digital Transformation Strategy",
        text: "Roadmaps that align technology investment with measurable business outcomes.",
        items: ["Current state assessment", "Future state architecture", "Transformation roadmap", "ROI modeling"],
      },
      {
        title: "AI & Machine Learning Strategy",
        text: "Use-case portfolios, governance, and implementation plans for enterprise AI.",
        items: ["AI readiness assessment", "Use case portfolio", "Ethics and governance", "Implementation plan"],
      },
      {
        title: "Cloud Migration & Modernization",
        text: "Cloud-native architecture and migration strategies for legacy estates.",
        items: ["Cloud strategy", "Migration plan", "Cost optimization", "Security and compliance"],
      },
      {
        title: "Product Strategy & Innovation",
        text: "Discovery, market research, and go-to-market plans for new digital products.",
        items: ["Market analysis", "Product roadmap", "MVP definition", "Launch strategy"],
      },
      {
        title: "Data Strategy & Analytics",
        text: "Governance, analytics platforms, and decision frameworks.",
        items: ["Data strategy", "Governance model", "Analytics platform design", "KPI framework"],
      },
      {
        title: "Organizational Change",
        text: "Adoption plans, capability building, and communication for digital programs.",
        items: ["Change plan", "Training curriculum", "Communication strategy", "Adoption metrics"],
      },
    ],
  },
  {
    slug: "staffing",
    title: "Staffing",
    headline: "Deploy hybrid teams around your goals.",
    image: "/images/collab.jpg",
    imageAlt: "Engineers collaborating around laptops in a shared workspace",
    summary:
      "Engineers, designers, analysts, and delivery leads plug into your squads with clear scope and delivery metrics.",
    points: [
      "Flexible pods with agreed service levels",
      "Specialists matched to the work",
      "Knowledge transfer in every engagement",
    ],
    offerings: [
      {
        title: "Embedded Pods",
        text: "Cross-functional teams that plug into your backlog with shared OKRs.",
        items: ["Shared ownership", "Integrated workflows", "Direct collaboration", "Outcome alignment"],
      },
      {
        title: "Specialist Augmentation",
        text: "Architects, analysts, SREs, and program leads for high-priority work.",
        items: ["Rapid skill access", "Flexible terms", "Domain expertise", "Security-aware staffing"],
      },
      {
        title: "Managed Squads",
        text: "Outcome-based teams with velocity dashboards and quality guardrails.",
        items: ["Full team ownership", "Transparent metrics", "Built-in QA", "Continuous improvement"],
      },
      {
        title: "Hybrid Teams",
        text: "Your people plus our specialists, with knowledge transfer built in.",
        items: ["Upskilling", "Cultural integration", "Smooth handoff", "Lasting capability"],
      },
    ],
  },
  {
    slug: "training",
    title: "Training",
    headline: "Upskill teams with hands-on academies.",
    image: "/images/training.jpg",
    imageAlt: "Instructor leading a classroom session on a large display",
    summary:
      "Capability academies pair live instruction with practical work so teams can apply modern delivery and AI practice.",
    points: [
      "Curricula for leaders, makers, and operators",
      "Hands-on labs with real project context",
      "Coaching and certification preparation",
    ],
    offerings: [
      {
        title: "Leader Immersion",
        text: "Executive labs that align roadmaps and investment theses.",
        items: ["Strategic planning", "Technology roadmaps", "Investment decisions", "Transformation"],
      },
      {
        title: "Maker Studios",
        text: "Hands-on sprints using live codebases and datasets.",
        items: ["Practical coding", "Real projects", "Best practices", "Tool mastery"],
      },
      {
        title: "Operator Enablement",
        text: "Playbooks and simulations for teams who run new products.",
        items: ["Operations", "Support processes", "Scaling", "Incident management"],
      },
      {
        title: "Certification Pathways",
        text: "Structured programs for cloud, security, and development credentials.",
        items: ["Exam readiness", "Industry standards", "Career growth", "Skill validation"],
      },
    ],
  },
  {
    slug: "it-solutions",
    title: "IT Solutions",
    headline: "Engineer platforms that scale responsibly.",
    image: "/images/servers.jpg",
    imageAlt: "Server racks with network cabling in a data center",
    summary:
      "Secure, cloud-native platforms with observability, DevSecOps, and automation from day one.",
    points: [
      "Modernization and cloud migration",
      "AI copilots and workflow automation",
      "SRE, FinOps, and managed evolution",
    ],
    offerings: [
      {
        title: "Platform Modernization",
        text: "Domain-driven design, event backbones, and zero-downtime migration.",
        items: ["Legacy transformation", "Microservices", "Event-driven design", "API-first delivery"],
      },
      {
        title: "AI & Automation",
        text: "Copilots, intelligent workflows, and decision automation on trusted data.",
        items: ["AI assistants", "Workflow automation", "ML pipelines", "Computer vision"],
      },
      {
        title: "Cloud Infrastructure",
        text: "Scalable cloud-native infrastructure across major platforms.",
        items: ["Architecture design", "Infrastructure as Code", "Multi-cloud", "Cloud security"],
      },
      {
        title: "DevSecOps & Security",
        text: "Security integrated into every stage of delivery.",
        items: ["Security automation", "Vulnerability management", "IAM", "Threat detection"],
      },
      {
        title: "Data Platforms",
        text: "Real-time analytics, machine learning, and business intelligence.",
        items: ["Data lakes", "Streaming", "Warehousing", "Governance"],
      },
      {
        title: "Run & Evolve",
        text: "SRE, FinOps, and continuous improvement after launch.",
        items: ["Reliability engineering", "Cost optimization", "Incident response", "Performance"],
      },
    ],
  },
  {
    slug: "visa-sponsorship",
    title: "Visa Sponsorship",
    headline: "Support global talent with a compliant process.",
    image: "/images/passport.jpg",
    imageAlt: "Globe and travel documents on a desk",
    summary:
      "Employers and skilled professionals get a structured path through eligibility, filing, and post-approval support.",
    points: [
      "Eligibility assessments and strategy",
      "Document preparation and petitions",
      "Guidance from filing to compliance",
    ],
    offerings: [
      {
        title: "Work Visa Strategy",
        text: "Role, location, and timeline planning aligned with current regulations.",
        items: ["Eligibility review", "Sponsorship plan", "Timeline design", "Risk flags"],
      },
      {
        title: "Petition Coordination",
        text: "Document assembly and filing support with a dedicated case team.",
        items: ["Document checklist", "Petition prep", "Status tracking", "RFE support"],
      },
      {
        title: "Green Card Pathways",
        text: "Employment-based residency support for long-term talent plans.",
        items: ["PERM planning", "I-140 support", "Priority dates", "Family coordination"],
      },
      {
        title: "Post-Approval Compliance",
        text: "Ongoing obligations after approval so programs stay audit-ready.",
        items: ["Onboarding checks", "Record keeping", "Renewals", "Policy updates"],
      },
    ],
  },
];

export const faqs = [
  {
    q: "How does an engagement start?",
    a: "Share the outcome you need. We respond with a practical next step, then frame scope, constraints, and a delivery rhythm with your team.",
  },
  {
    q: "Which service lines can we combine?",
    a: "Consulting, staffing, training, IT solutions, and visa sponsorship can be combined around one program so strategy, people, and platforms stay aligned.",
  },
  {
    q: "Do you work with our existing teams?",
    a: "Yes. Pods embed with your staff, share playbooks, and transfer practices so your organization can keep running the work after launch.",
  },
  {
    q: "How do you handle AI guardrails?",
    a: "Responsible intelligence is part of delivery: data governance, explainability, and operating controls are designed with the product, not added later.",
  },
  {
    q: "Where can we see product details?",
    a: "Product and accelerator details are shared on request. Use the contact form and we will walk through the option that fits your brief.",
  },
];

export const industries = [
  {
    title: "Banking & Financial Services",
    image: "/images/finance.jpg",
    imageAlt: "Financial market charts on a trading display",
    text: "Cloud-native cores, fraud controls, and digital channels that meet regulatory rigor.",
    items: ["RegTech automation", "Risk and credit intelligence", "Digital banking platforms"],
  },
  {
    title: "Healthcare & Life Sciences",
    image: "/images/healthcare.jpg",
    imageAlt: "Clinician using a smartphone in a medical setting",
    text: "Interoperable data, virtual care, and AI-assisted clinical workflows.",
    items: ["EHR integration", "Clinical copilots", "HIPAA-ready architecture"],
  },
  {
    title: "Media & Entertainment",
    image: "/images/media.jpg",
    imageAlt: "Film production lighting and camera equipment",
    text: "Low-latency streaming, live ops, and personalization across every surface.",
    items: ["Edge acceleration", "Recommendations", "Multi-platform distribution"],
  },
  {
    title: "Telecommunications",
    image: "/images/telecom.jpg",
    imageAlt: "Network cables connected in a communications rack",
    text: "5G, edge, and IoT stacks with automated assurance.",
    items: ["Network automation", "Edge strategy", "Customer experience"],
  },
  {
    title: "Energy & Utilities",
    image: "/images/energy.jpg",
    imageAlt: "High-voltage power lines at sunset",
    text: "Smart grids, renewables orchestration, and predictive maintenance.",
    items: ["Grid modernization", "Dispatch platforms", "Predictive maintenance"],
  },
  {
    title: "Oil & Gas",
    image: "/images/oil.jpg",
    imageAlt: "Industrial piping and processing equipment",
    text: "Upstream and downstream systems for safer, more efficient operations.",
    items: ["Production systems", "Pipeline management", "Refining operations"],
  },
  {
    title: "Retail & Consumer Goods",
    image: "/images/retail.jpg",
    imageAlt: "Retail store interior with product displays",
    text: "Commerce platforms and engagement systems that lift loyalty and margin.",
    items: ["E-commerce", "Inventory intelligence", "Customer experience"],
  },
  {
    title: "Manufacturing",
    image: "/images/factory.jpg",
    imageAlt: "Engineer working on a laptop beside automated manufacturing equipment",
    text: "Digitized plants, demand sensing, and Industry 4.0 programs.",
    items: ["Supply chain visibility", "Plant automation", "Smart factories"],
  },
  {
    title: "Transportation & Logistics",
    image: "/images/logistics.jpg",
    imageAlt: "Warehouse aisles with palletized inventory",
    text: "Fleet, warehouse, and network platforms with live visibility.",
    items: ["Route optimization", "Warehouse systems", "Supply chain analytics"],
  },
  {
    title: "Travel & Hospitality",
    image: "/images/travel.jpg",
    imageAlt: "Airplane wing above clouds during flight",
    text: "Booking, property, and guest experience platforms.",
    items: ["Property systems", "Reservations", "Guest journeys"],
  },
  {
    title: "Automotive",
    image: "/images/auto.jpg",
    imageAlt: "Modern car in a showroom",
    text: "Connected services and in-cabin experiences on safety-grade platforms.",
    items: ["Connected vehicles", "Telematics", "In-vehicle UX"],
  },
  {
    title: "Education",
    image: "/images/education.jpg",
    imageAlt: "Books, pencils, and classroom learning materials",
    text: "Learning platforms that modernize teaching, administration, and access.",
    items: ["LMS platforms", "Student systems", "Online education"],
  },
  {
    title: "Government & Public Sector",
    image: "/images/government.jpg",
    imageAlt: "Legislative chamber during a public session",
    text: "Citizen services and modernization programs with accessibility built in.",
    items: ["Digital government", "Citizen portals", "Public modernization"],
  },
  {
    title: "Insurance",
    image: "/images/insurance.jpg",
    imageAlt: "Policy documents and a pen on a desk",
    text: "Claims, policy, and underwriting systems that shorten cycle time.",
    items: ["Claims platforms", "Policy administration", "Risk analytics"],
  },
];
