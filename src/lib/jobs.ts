import { Job, Company } from "./types";

const companies: Record<string, Company> = {
  stripe: {
    id: "stripe",
    name: "Stripe",
    logo: "S",
    description:
      "Stripe is a financial infrastructure platform for businesses. Millions of companies use Stripe to accept payments, grow their revenue, and accelerate new business opportunities.",
    website: "https://stripe.com",
    industry: "Fintech",
    size: "5,000 - 10,000",
    founded: 2010,
    location: "San Francisco, CA",
  },
  vercel: {
    id: "vercel",
    name: "Vercel",
    logo: "V",
    description:
      "Vercel provides the developer experience and infrastructure to build, scale, and secure a faster, more personalized web.",
    website: "https://vercel.com",
    industry: "Cloud Infrastructure",
    size: "500 - 1,000",
    founded: 2015,
    location: "San Francisco, CA",
  },
  datadog: {
    id: "datadog",
    name: "Datadog",
    logo: "D",
    description:
      "Datadog is the monitoring and security platform for cloud applications. Their SaaS platform integrates and automates infrastructure monitoring, APM, and log management.",
    website: "https://datadoghq.com",
    industry: "Cloud Monitoring",
    size: "5,000 - 10,000",
    founded: 2010,
    location: "New York, NY",
  },
  figma: {
    id: "figma",
    name: "Figma",
    logo: "F",
    description:
      "Figma is a collaborative design tool that enables teams to design, prototype, and gather feedback all in one place.",
    website: "https://figma.com",
    industry: "Design Tools",
    size: "1,000 - 5,000",
    founded: 2012,
    location: "San Francisco, CA",
  },
  notion: {
    id: "notion",
    name: "Notion",
    logo: "N",
    description:
      "Notion is the connected workspace where better, faster work happens. It combines wikis, docs, and project management into one tool.",
    website: "https://notion.so",
    industry: "Productivity",
    size: "500 - 1,000",
    founded: 2013,
    location: "San Francisco, CA",
  },
  linear: {
    id: "linear",
    name: "Linear",
    logo: "L",
    description:
      "Linear is a purpose-built tool for planning and building products. Streamline issues, sprints, and product roadmaps.",
    website: "https://linear.app",
    industry: "Project Management",
    size: "50 - 200",
    founded: 2019,
    location: "San Francisco, CA",
  },
  shopify: {
    id: "shopify",
    name: "Shopify",
    logo: "SH",
    description:
      "Shopify is a leading global commerce company providing trusted tools to start, grow, market, and manage a retail business of any size.",
    website: "https://shopify.com",
    industry: "E-Commerce",
    size: "10,000+",
    founded: 2006,
    location: "Ottawa, Canada",
  },
  cloudflare: {
    id: "cloudflare",
    name: "Cloudflare",
    logo: "CF",
    description:
      "Cloudflare is a global cloud platform that delivers a broad range of network services to businesses of all sizes around the world.",
    website: "https://cloudflare.com",
    industry: "Cloud Security",
    size: "5,000 - 10,000",
    founded: 2009,
    location: "San Francisco, CA",
  },
  supabase: {
    id: "supabase",
    name: "Supabase",
    logo: "SB",
    description:
      "Supabase is an open source Firebase alternative. Start your project with a Postgres database, authentication, instant APIs, edge functions, and realtime subscriptions.",
    website: "https://supabase.com",
    industry: "Developer Tools",
    size: "200 - 500",
    founded: 2020,
    location: "Remote",
  },
  plaid: {
    id: "plaid",
    name: "Plaid",
    logo: "P",
    description:
      "Plaid is a data network that powers the tools millions of people rely on to live a healthier financial life.",
    website: "https://plaid.com",
    industry: "Fintech",
    size: "1,000 - 5,000",
    founded: 2013,
    location: "San Francisco, CA",
  },
  hashicorp: {
    id: "hashicorp",
    name: "HashiCorp",
    logo: "HC",
    description:
      "HashiCorp provides infrastructure automation software for multi-cloud environments, enabling enterprises to unlock a common cloud operating model.",
    website: "https://hashicorp.com",
    industry: "Infrastructure",
    size: "1,000 - 5,000",
    founded: 2012,
    location: "San Francisco, CA",
  },
};

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: companies.stripe,
    location: "San Francisco, CA",
    salary: { min: 180000, max: 240000, currency: "USD" },
    type: "Full-time",
    experience: "Senior",
    workMode: "Hybrid",
    description:
      "We are looking for a Senior Frontend Engineer to join our Payments team. You will build and maintain the user-facing surfaces that millions of businesses use to manage their payments infrastructure. You will work closely with designers, product managers, and backend engineers to deliver exceptional user experiences.",
    requirements: [
      "5+ years of experience building production web applications",
      "Expert-level proficiency in React, TypeScript, and modern CSS",
      "Experience with state management solutions (Redux, Zustand, or similar)",
      "Strong understanding of web performance optimization techniques",
      "Experience with design systems and component libraries",
      "Familiarity with testing frameworks (Jest, Playwright, or Cypress)",
      "Excellent communication and collaboration skills",
    ],
    benefits: [
      "Competitive equity package",
      "401(k) with company match",
      "Comprehensive health, dental, and vision insurance",
      "Flexible PTO and remote-friendly culture",
      "$10,000 annual learning and development budget",
      "Home office stipend",
    ],
    tags: ["React", "TypeScript", "CSS", "Design Systems", "Payments"],
    postedAt: daysAgo(1),
    applicationUrl: "#",
    featured: true,
  },
  {
    id: "2",
    title: "Full Stack Developer",
    company: companies.vercel,
    location: "Remote",
    salary: { min: 150000, max: 210000, currency: "USD" },
    type: "Full-time",
    experience: "Mid",
    workMode: "Remote",
    description:
      "Join Vercel as a Full Stack Developer and help build the platform that powers the modern web. You will contribute to our dashboard, API services, and developer tools used by millions of developers worldwide. This is a remote-first position open to candidates in the US and Europe.",
    requirements: [
      "3+ years of experience with Next.js and React",
      "Strong proficiency in TypeScript and Node.js",
      "Experience with databases (PostgreSQL, Redis)",
      "Understanding of serverless and edge computing concepts",
      "Experience building and consuming REST and GraphQL APIs",
      "Familiarity with CI/CD pipelines and deployment workflows",
    ],
    benefits: [
      "Fully remote with flexible hours",
      "Stock options",
      "Health insurance coverage",
      "Annual team retreats in exciting locations",
      "Latest MacBook Pro and home office budget",
      "Generous parental leave",
    ],
    tags: ["Next.js", "React", "Node.js", "TypeScript", "Serverless"],
    postedAt: daysAgo(2),
    applicationUrl: "#",
    featured: true,
  },
  {
    id: "3",
    title: "DevOps Engineer",
    company: companies.datadog,
    location: "New York, NY",
    salary: { min: 160000, max: 220000, currency: "USD" },
    type: "Full-time",
    experience: "Senior",
    workMode: "Hybrid",
    description:
      "As a DevOps Engineer at Datadog, you will design, build, and maintain the infrastructure that supports our monitoring platform processing trillions of data points per day. You will work on Kubernetes clusters, CI/CD pipelines, and cloud infrastructure at massive scale.",
    requirements: [
      "5+ years of experience in DevOps or SRE roles",
      "Deep expertise with Kubernetes and container orchestration",
      "Proficiency with IaC tools (Terraform, Pulumi, or CloudFormation)",
      "Experience with AWS, GCP, or Azure at production scale",
      "Strong scripting skills in Python, Go, or Bash",
      "Experience with monitoring, alerting, and incident response",
      "Understanding of networking and security best practices",
    ],
    benefits: [
      "Competitive base salary plus annual bonus",
      "Equity compensation",
      "Premium healthcare coverage",
      "On-site gym and wellness programs",
      "Commuter benefits",
      "Dog-friendly office",
    ],
    tags: ["Kubernetes", "AWS", "Terraform", "Docker", "CI/CD"],
    postedAt: daysAgo(3),
    applicationUrl: "#",
    featured: true,
  },
  {
    id: "4",
    title: "Product Designer",
    company: companies.figma,
    location: "San Francisco, CA",
    salary: { min: 140000, max: 200000, currency: "USD" },
    type: "Full-time",
    experience: "Mid",
    workMode: "Hybrid",
    description:
      "Figma is looking for a Product Designer to help shape the future of collaborative design. You will design features used by millions of designers, developers, and teams worldwide. You will work across the entire product lifecycle from concept to launch.",
    requirements: [
      "4+ years of product design experience",
      "Strong portfolio demonstrating end-to-end product design work",
      "Expertise in Figma (naturally!) and prototyping tools",
      "Experience with user research and usability testing",
      "Understanding of design systems and component-based design",
      "Ability to communicate design rationale to stakeholders",
    ],
    benefits: [
      "Competitive salary and equity",
      "Health, dental, and vision coverage",
      "Flexible time off",
      "Annual conference budget",
      "Lunch and snacks provided",
      "Home office setup allowance",
    ],
    tags: ["UI/UX", "Figma", "Design Systems", "Prototyping", "User Research"],
    postedAt: daysAgo(4),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "5",
    title: "Backend Engineer (Rust)",
    company: companies.cloudflare,
    location: "Austin, TX",
    salary: { min: 170000, max: 230000, currency: "USD" },
    type: "Full-time",
    experience: "Senior",
    workMode: "On-site",
    description:
      "Join Cloudflare's Workers team and help build the next generation of serverless computing at the edge. You will write high-performance Rust code that runs on our global network spanning 300+ cities worldwide. This is a unique opportunity to work on systems that handle millions of requests per second.",
    requirements: [
      "4+ years of systems programming experience",
      "Proficiency in Rust with production experience",
      "Understanding of HTTP, TCP/IP, and DNS protocols",
      "Experience with distributed systems and concurrency",
      "Performance profiling and optimization skills",
      "Familiarity with WebAssembly is a plus",
    ],
    benefits: [
      "Top-tier compensation with equity",
      "Unlimited PTO",
      "Health, dental, vision, and life insurance",
      "401(k) matching",
      "Quarterly team offsites",
      "Relocation assistance available",
    ],
    tags: ["Rust", "Systems Programming", "Edge Computing", "WebAssembly", "Distributed Systems"],
    postedAt: daysAgo(5),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "6",
    title: "Data Scientist",
    company: companies.notion,
    location: "San Francisco, CA",
    salary: { min: 155000, max: 210000, currency: "USD" },
    type: "Full-time",
    experience: "Mid",
    workMode: "Hybrid",
    description:
      "Notion is seeking a Data Scientist to help us understand how teams collaborate and build knowledge. You will analyze user behavior, build ML models, and provide insights that directly influence product decisions. You will partner with product, engineering, and design teams to drive data-informed strategies.",
    requirements: [
      "3+ years of experience in data science or analytics",
      "Proficiency in Python and SQL",
      "Experience with ML frameworks (scikit-learn, TensorFlow, or PyTorch)",
      "Strong statistical analysis and experimentation skills",
      "Experience with data visualization tools (Tableau, Looker, or similar)",
      "Ability to communicate complex findings to non-technical audiences",
    ],
    benefits: [
      "Competitive salary and equity",
      "Comprehensive health benefits",
      "Flexible work schedule",
      "Professional development stipend",
      "Team lunches and social events",
      "Notion workspace credits",
    ],
    tags: ["Python", "Machine Learning", "SQL", "Analytics", "Data Visualization"],
    postedAt: daysAgo(6),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "7",
    title: "Engineering Manager",
    company: companies.linear,
    location: "Remote",
    salary: { min: 200000, max: 270000, currency: "USD" },
    type: "Full-time",
    experience: "Lead",
    workMode: "Remote",
    description:
      "Linear is looking for an Engineering Manager to lead one of our product engineering teams. You will manage a team of 5-8 engineers, define technical direction, and ensure the team delivers high-quality software at pace. We value craft, speed, and attention to detail.",
    requirements: [
      "6+ years of software engineering experience with 2+ years in management",
      "Track record of building and scaling high-performing engineering teams",
      "Strong technical background with ability to contribute to architectural decisions",
      "Experience with agile methodologies and project planning",
      "Excellent mentoring and people development skills",
      "Experience in a startup or high-growth environment",
    ],
    benefits: [
      "Generous equity package",
      "Fully remote with async-first culture",
      "Unlimited PTO with minimum 3 weeks encouraged",
      "Premium health coverage globally",
      "$5,000 home office budget",
      "Annual company retreats",
    ],
    tags: ["Leadership", "Engineering Management", "Agile", "Team Building", "Technical Strategy"],
    postedAt: daysAgo(7),
    applicationUrl: "#",
    featured: true,
  },
  {
    id: "8",
    title: "Mobile Developer (React Native)",
    company: companies.shopify,
    location: "Remote",
    salary: { min: 130000, max: 190000, currency: "USD" },
    type: "Full-time",
    experience: "Mid",
    workMode: "Remote",
    description:
      "Shopify is hiring a Mobile Developer to help build commerce experiences for merchants on the go. You will work on our React Native mobile application used by millions of merchants to manage their stores, track orders, and engage with customers from anywhere.",
    requirements: [
      "3+ years of mobile development experience",
      "Strong proficiency with React Native and TypeScript",
      "Experience with native iOS or Android development",
      "Knowledge of mobile CI/CD and app store deployment",
      "Experience with mobile performance optimization",
      "Understanding of accessibility standards for mobile",
    ],
    benefits: [
      "Competitive salary in local currency",
      "Stock options with yearly grants",
      "Health benefits from day one",
      "Flexible working hours",
      "$5,000 annual learning budget",
      "Employee discount on Shopify services",
    ],
    tags: ["React Native", "TypeScript", "Mobile", "iOS", "Android"],
    postedAt: daysAgo(8),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "9",
    title: "Platform Engineer",
    company: companies.supabase,
    location: "Remote",
    salary: { min: 145000, max: 200000, currency: "USD" },
    type: "Full-time",
    experience: "Senior",
    workMode: "Remote",
    description:
      "Supabase is looking for a Platform Engineer to help scale our open-source Postgres platform. You will work on database provisioning, monitoring, and management systems that power hundreds of thousands of projects. We are a globally distributed team building in the open.",
    requirements: [
      "5+ years of backend or platform engineering experience",
      "Deep knowledge of PostgreSQL internals and administration",
      "Experience with Go, Rust, or Elixir",
      "Familiarity with Kubernetes and cloud-native architectures",
      "Experience with multi-tenant systems at scale",
      "Open source contribution experience is a plus",
    ],
    benefits: [
      "Fully remote with flexible schedule",
      "Equity in a high-growth startup",
      "Health insurance stipend",
      "Co-working space allowance",
      "Annual team meetups worldwide",
      "Latest hardware of your choice",
    ],
    tags: ["PostgreSQL", "Go", "Kubernetes", "Open Source", "Platform Engineering"],
    postedAt: daysAgo(10),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "10",
    title: "Security Engineer",
    company: companies.plaid,
    location: "San Francisco, CA",
    salary: { min: 175000, max: 245000, currency: "USD" },
    type: "Full-time",
    experience: "Senior",
    workMode: "Hybrid",
    description:
      "Plaid is hiring a Security Engineer to protect the financial data of millions of users. You will design and implement security controls, conduct threat modeling, perform penetration testing, and lead incident response efforts. You will work at the intersection of security and fintech.",
    requirements: [
      "5+ years of security engineering experience",
      "Experience with application security, network security, and cloud security",
      "Knowledge of OWASP Top 10 and common vulnerability patterns",
      "Experience with security tools (Burp Suite, Semgrep, SAST/DAST)",
      "Familiarity with compliance frameworks (SOC 2, PCI DSS)",
      "Programming experience in Python, Go, or JavaScript",
      "Relevant security certifications (OSCP, CEH) are a plus",
    ],
    benefits: [
      "Premium compensation and equity",
      "Comprehensive medical, dental, and vision",
      "401(k) with generous match",
      "Flexible PTO with summer Fridays",
      "Professional development and conference budget",
      "Commuter and wellness benefits",
    ],
    tags: ["Security", "Penetration Testing", "Cloud Security", "Fintech", "Compliance"],
    postedAt: daysAgo(12),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "11",
    title: "Junior Frontend Developer",
    company: companies.notion,
    location: "New York, NY",
    salary: { min: 85000, max: 120000, currency: "USD" },
    type: "Full-time",
    experience: "Entry",
    workMode: "On-site",
    description:
      "Notion is looking for a Junior Frontend Developer to join our growing web team. This is an excellent opportunity for early-career engineers who are passionate about building beautiful, performant user interfaces. You will be mentored by senior engineers while contributing to production features from day one.",
    requirements: [
      "Bachelor's degree in Computer Science or equivalent experience",
      "Familiarity with React and modern JavaScript/TypeScript",
      "Understanding of HTML, CSS, and responsive design",
      "Eagerness to learn and grow as an engineer",
      "Portfolio or personal projects demonstrating frontend skills",
      "Strong problem-solving abilities",
    ],
    benefits: [
      "Competitive entry-level salary",
      "Stock options",
      "Health and dental insurance",
      "Structured mentorship program",
      "Learning and development budget",
      "Free lunch daily",
    ],
    tags: ["React", "JavaScript", "HTML/CSS", "Junior", "Mentorship"],
    postedAt: daysAgo(14),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "12",
    title: "Infrastructure Engineer",
    company: companies.hashicorp,
    location: "Seattle, WA",
    salary: { min: 165000, max: 225000, currency: "USD" },
    type: "Full-time",
    experience: "Senior",
    workMode: "Hybrid",
    description:
      "HashiCorp is seeking an Infrastructure Engineer to work on Terraform Cloud and Terraform Enterprise. You will build the systems that help thousands of organizations manage their cloud infrastructure at scale. This role combines deep infrastructure knowledge with Go development.",
    requirements: [
      "5+ years of infrastructure or platform engineering experience",
      "Strong proficiency in Go",
      "Expert-level Terraform knowledge",
      "Experience with multi-cloud environments (AWS, GCP, Azure)",
      "Knowledge of container orchestration and service mesh",
      "Experience with distributed systems design patterns",
    ],
    benefits: [
      "Competitive salary and RSUs",
      "100% remote-friendly within US",
      "Platinum-tier health insurance",
      "401(k) matching up to 4%",
      "Generous parental leave",
      "$2,000 annual WFH stipend",
    ],
    tags: ["Go", "Terraform", "AWS", "Infrastructure", "Multi-cloud"],
    postedAt: daysAgo(15),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "13",
    title: "QA Automation Engineer",
    company: companies.stripe,
    location: "Seattle, WA",
    salary: { min: 140000, max: 190000, currency: "USD" },
    type: "Full-time",
    experience: "Mid",
    workMode: "On-site",
    description:
      "Stripe is looking for a QA Automation Engineer to ensure the reliability and quality of our payment processing systems. You will design and implement automated test frameworks, build CI/CD test pipelines, and collaborate with developers to shift quality left in the development process.",
    requirements: [
      "3+ years of QA automation experience",
      "Proficiency with test frameworks (Playwright, Cypress, or Selenium)",
      "Experience with API testing and contract testing",
      "Strong programming skills in TypeScript or Python",
      "Experience with CI/CD pipeline integration",
      "Understanding of test pyramid and testing strategies",
    ],
    benefits: [
      "Competitive compensation package",
      "Equity grants",
      "Health, dental, and vision coverage",
      "401(k) with employer match",
      "Catered meals and snacks",
      "Transit benefits",
    ],
    tags: ["QA", "Automation", "Playwright", "TypeScript", "CI/CD"],
    postedAt: daysAgo(18),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "14",
    title: "Technical Writer",
    company: companies.supabase,
    location: "Remote",
    salary: { min: 100000, max: 145000, currency: "USD" },
    type: "Contract",
    experience: "Mid",
    workMode: "Remote",
    description:
      "Supabase is hiring a Technical Writer to create world-class documentation for our open-source platform. You will write guides, tutorials, API references, and blog posts that help developers get the most out of Supabase. Our docs are open source and community-driven.",
    requirements: [
      "3+ years of technical writing experience for developer audiences",
      "Strong understanding of web development concepts",
      "Experience with docs-as-code workflows (Markdown, Git)",
      "Ability to explain complex technical concepts simply",
      "Experience with API documentation (OpenAPI/Swagger)",
      "Familiarity with databases and backend concepts",
    ],
    benefits: [
      "Competitive contract rate",
      "Fully remote position",
      "Flexible hours",
      "Conference attendance opportunities",
      "Work on open-source documentation",
      "Equipment stipend",
    ],
    tags: ["Technical Writing", "Documentation", "API Docs", "Markdown", "Developer Relations"],
    postedAt: daysAgo(20),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "15",
    title: "Machine Learning Engineer",
    company: companies.datadog,
    location: "Boston, MA",
    salary: { min: 185000, max: 260000, currency: "USD" },
    type: "Full-time",
    experience: "Senior",
    workMode: "Hybrid",
    description:
      "Datadog is looking for a Machine Learning Engineer to build intelligent features into our monitoring platform. You will develop models for anomaly detection, forecasting, and automated root cause analysis that process trillions of data points. This role sits at the intersection of ML research and production engineering.",
    requirements: [
      "5+ years of experience in ML/AI engineering",
      "Strong background in time-series analysis and anomaly detection",
      "Proficiency in Python with ML frameworks (PyTorch, TensorFlow)",
      "Experience deploying ML models to production at scale",
      "Knowledge of MLOps practices and tools",
      "MS or PhD in Computer Science, Mathematics, or related field preferred",
    ],
    benefits: [
      "Top-of-market compensation",
      "Significant equity grant",
      "Premium healthcare with dental and vision",
      "Annual learning budget and conference attendance",
      "Gym membership reimbursement",
      "On-site meals in Boston office",
    ],
    tags: ["Machine Learning", "Python", "PyTorch", "Anomaly Detection", "MLOps"],
    postedAt: daysAgo(22),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "16",
    title: "Developer Advocate",
    company: companies.vercel,
    location: "Remote",
    salary: { min: 130000, max: 180000, currency: "USD" },
    type: "Full-time",
    experience: "Mid",
    workMode: "Remote",
    description:
      "Vercel is looking for a Developer Advocate to champion the Next.js ecosystem and help developers build better web experiences. You will create content, speak at conferences, build demo applications, and engage with the developer community to drive adoption and gather feedback.",
    requirements: [
      "3+ years of software development experience",
      "Proven experience with Next.js and the React ecosystem",
      "Strong technical writing and public speaking skills",
      "Active presence in the developer community (blog, Twitter, GitHub)",
      "Experience creating technical tutorials and video content",
      "Ability to travel for conferences and events (up to 30%)",
    ],
    benefits: [
      "Competitive salary with equity",
      "Full remote with travel budget",
      "Health and wellness benefits",
      "Conference travel and speaking opportunities",
      "Latest tech equipment",
      "Generous content creation budget",
    ],
    tags: ["DevRel", "Next.js", "Content Creation", "Public Speaking", "Community"],
    postedAt: daysAgo(25),
    applicationUrl: "#",
    featured: false,
  },
  {
    id: "17",
    title: "Site Reliability Engineer",
    company: companies.cloudflare,
    location: "Denver, CO",
    salary: { min: 155000, max: 215000, currency: "USD" },
    type: "Full-time",
    experience: "Senior",
    workMode: "On-site",
    description:
      "Cloudflare is seeking an SRE to help maintain and improve the reliability of our global network. You will be responsible for the availability of systems that serve over 20% of the internet. You will design and implement automation, improve observability, and participate in on-call rotations.",
    requirements: [
      "5+ years of SRE or production engineering experience",
      "Strong Linux systems administration skills",
      "Experience with large-scale distributed systems",
      "Proficiency in Go, Python, or Rust",
      "Experience with observability tools and practices",
      "On-call experience with structured incident response",
    ],
    benefits: [
      "Competitive salary and stock options",
      "Health, dental, and vision insurance",
      "401(k) plan",
      "Flexible work schedule",
      "Professional development budget",
      "Relocation package available",
    ],
    tags: ["SRE", "Linux", "Go", "Distributed Systems", "Observability"],
    postedAt: daysAgo(28),
    applicationUrl: "#",
    featured: false,
  },
];

/**
 * Get all jobs.
 */
export function getAllJobs(): Job[] {
  return mockJobs;
}

/**
 * Get a single job by its ID.
 */
export function getJobById(id: string): Job | undefined {
  return mockJobs.find((job) => job.id === id);
}

/**
 * Get featured jobs.
 */
export function getFeaturedJobs(): Job[] {
  return mockJobs.filter((job) => job.featured);
}

/**
 * Get similar jobs based on tags or company.
 */
export function getSimilarJobs(job: Job, limit: number = 3): Job[] {
  return mockJobs
    .filter((j) => j.id !== job.id)
    .map((j) => {
      const commonTags = j.tags.filter((tag) => job.tags.includes(tag)).length;
      const sameCompany = j.company.id === job.company.id ? 2 : 0;
      const sameType = j.type === job.type ? 1 : 0;
      return { job: j, score: commonTags + sameCompany + sameType };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.job);
}

/**
 * Get unique companies from the job listings.
 */
export function getUniqueCompanies(): Company[] {
  const seen = new Set<string>();
  return mockJobs
    .map((job) => job.company)
    .filter((company) => {
      if (seen.has(company.id)) return false;
      seen.add(company.id);
      return true;
    });
}
