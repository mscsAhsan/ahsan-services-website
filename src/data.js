import { Code2, Globe, RefreshCw, LayoutDashboard, Bot, Mic, BrainCircuit, Workflow } from "lucide-react";

export const services = [
  {
    id: "ai-web", slug: "ai-web", image: "/images/service-ai-web.jpg", num: "01", icon: Code2, title: "AI & Web Engineering",
    tag: "Intelligent web apps and platforms",
    desc: "We design and build modern web products with AI at the core: fast, secure, scalable and ready for real users.",
    long: "Most projects start as an idea and a rough sketch. We turn that into a working product: a clear scope, a modern front end, a solid back end, and AI features that do real work instead of sitting on a slide. Everything is built to be fast, secure and easy to keep running.",
    items: ["AI-powered web apps", "Full-stack development", "REST / GraphQL APIs", "Admin dashboards", "Chatbot integration", "Cloud deployment"],
    tools: ["React", "Next.js", "Node.js", "Python", "FastAPI", "PostgreSQL"],
    faqs: [
      { q: "How do we start?", a: "Tell us about your idea through the Contact page or WhatsApp. We talk through the goal, the audience and what success looks like, then agree on scope before any work begins." },
      { q: "What do you need from me?", a: "A short description of the product, any content or accounts you already have, and one or two examples of products you like. We handle the rest." },
      { q: "Do you support the product after launch?", a: "Yes. Support and updates are part of every package, and we fix anything we built." },
      { q: "Can AI features be added to a site I already have?", a: "Yes. Chatbots, search, recommendations and automations can usually be added to a site you already run." },
    ],
  },
  {
    id: "websites", slug: "websites", image: "/images/service-websites.jpg", num: "02", icon: Globe, title: "Websites",
    tag: "Fast, beautiful, conversion-ready",
    desc: "Premium, responsive websites that look sharp on every device and turn visitors into customers. Built with WordPress, Shopify, React or HTML/CSS - the right stack for your goals.",
    long: "A website should load fast, look sharp on every screen and make it obvious what to do next. We build that: clean design, clear structure, and the technical setup - speed, SEO basics and hosting - handled for you. We work with WordPress, Shopify, React and plain HTML/CSS, and we pick the stack that fits your budget and your plans.",
    items: ["WordPress websites", "Shopify e-commerce stores", "React websites", "HTML/CSS builds", "Landing pages", "SEO and speed tuning"],
    tools: ["WordPress", "Shopify", "React", "HTML/CSS", "Tailwind", "Figma"],
    faqs: [
      { q: "How do we start?", a: "Tell us about your idea through the Contact page or WhatsApp. We talk through the goal, the audience and what success looks like, then agree on scope before any work begins." },
      { q: "I already have a website. Can you redesign it?", a: "Yes. That is our Website Redesign service: we review what you have, keep what works, and rebuild the design and structure around your goals." },
      { q: "Do you handle hosting and domain setup?", a: "Yes, hosting and maintenance are part of the service, and we help with domain setup." },
      { q: "Will my site work on phones?", a: "Yes. Every site is built responsive, so it works on phones, tablets and desktops." },
    ],
  },
  {
    id: "redesign", slug: "website-redesign", image: "/images/service-website-redesign.jpg", num: "03", icon: RefreshCw, title: "Website Redesign",
    tag: "A modern refresh that converts better",
    desc: "Your website, rebuilt for today: modern design, faster loading, a better mobile experience and clearer calls to action.",
    long: "A redesign is more than a new coat of paint. We review your current site, keep what works, and rebuild the design, structure and speed around your goals - so visitors stay longer and contact you more. Your content and your search visibility are protected along the way.",
    items: ["Full design refresh", "Speed optimisation", "Mobile-first rebuild", "UX and conversion review", "Content restructure", "SEO and analytics setup"],
    tools: ["WordPress", "Shopify", "React", "HTML/CSS", "Figma", "Tailwind"],
    faqs: [
      { q: "How do we start?", a: "Tell us about your idea through the Contact page or WhatsApp. We talk through the goal, the audience and what success looks like, then agree on scope before any work begins." },
      { q: "Will I lose my content or search rankings?", a: "No. We keep your content and URLs where possible, and set up redirects for pages that move, so your search visibility is protected." },
      { q: "Can you redesign a WordPress or Shopify site?", a: "Yes. We redesign WordPress, Shopify, React and HTML/CSS sites, and we keep the platform that suits you." },
      { q: "How long does a redesign take?", a: "It depends on the size of the site. Small sites take days, larger ones a few weeks. We agree a timeline before work begins." },
    ],
  },
  {
    id: "web-apps", slug: "web-apps-dashboards", image: "/images/service-dashboards.jpg", num: "04", icon: LayoutDashboard, title: "Web Apps & Dashboards",
    tag: "Interactive apps and data dashboards",
    desc: "Interactive web apps and dashboards with React front ends and Flask + REST API back ends: data in, answers out.",
    long: "Dashboards and web apps live or die by how easy they are to use. We build React front ends on Flask and REST API back ends, so your data turns into clear answers: tables, charts and workflows your team can actually use every day.",
    items: ["React front ends", "Flask + REST API back ends", "Admin dashboards", "Data visualisation", "Auth and user accounts", "Cloud deployment"],
    tools: ["React", "Flask", "REST APIs", "PostgreSQL", "Tailwind", "Node.js"],
    faqs: [
      { q: "How do we start?", a: "Tell us about your idea through the Contact page or WhatsApp. We talk through the goal, the audience and what success looks like, then agree on scope before any work begins." },
      { q: "Can the dashboard connect to my existing data?", a: "In most cases, yes. We connect to databases, spreadsheets and APIs you already use." },
      { q: "Do users get their own logins?", a: "Yes. Auth and user accounts are part of the service, with roles for different kinds of users." },
      { q: "What happens after launch?", a: "Support and updates are included, and we keep improving the app based on how your team uses it." },
    ],
  },
  {
    id: "chatbots", slug: "ai-chatbots-assistants", image: "/images/service-chatbots.jpg", num: "05", icon: Bot, title: "AI Chatbots & Assistants",
    tag: "Assistants that answer from your content",
    desc: "Cohere and LLM-powered chatbots that answer from your own content: trained on your docs, pages and FAQs, and plugged into your site or WhatsApp.",
    long: "A good assistant answers from your own content, not from guesswork. We build chatbots trained on your docs, pages and FAQs, plug them into your site or WhatsApp, and hand the conversation to a human when the question needs one.",
    items: ["LLM chatbots", "Trained on your content", "Website chat widget", "WhatsApp integration", "Multi-language replies", "Human handoff"],
    tools: ["Cohere", "Groq", "LangChain", "React", "Node.js", "Python"],
    faqs: [
      { q: "How do we start?", a: "Tell us about your idea through the Contact page or WhatsApp. We talk through the goal, the audience and what success looks like, then agree on scope before any work begins." },
      { q: "What content do you need to train the chatbot?", a: "Your docs, pages, FAQs or product information. If you do not have them written down, we help you put them together." },
      { q: "Can it reply in other languages?", a: "Yes. The assistant can reply in English and other languages your visitors use, matching how they write." },
      { q: "What happens when the bot cannot answer?", a: "The conversation is handed to a human, so no visitor is left without an answer." },
    ],
  },
  {
    id: "agents", slug: "ai-agents-voice-agents", image: "/images/service-ai-agents-voice-agents.jpg", num: "06", icon: Mic, title: "AI Agents & Voice Agents",
    tag: "Agents that work while you focus on business",
    desc: "Autonomous AI agents and voice assistants for your business: they answer calls, handle routine tasks and work across the tools you already use.",
    long: "An AI agent does more than answer questions. It takes actions: it books appointments, updates records, follows up with leads and handles phone calls with a natural voice - then hands over to a human when a person is needed.",
    items: ["Autonomous AI agents", "Voice assistants", "Phone and call handling", "Appointment booking", "CRM and tool integrations", "Human handoff"],
    tools: ["OpenAI", "Groq", "LangChain", "Twilio", "Python", "Node.js"],
    faqs: [
      { q: "How do we start?", a: "Tell us about your idea through the Contact page or WhatsApp. We talk through the goal, the audience and what success looks like, then agree on scope before any work begins." },
      { q: "What is the difference between an agent and a chatbot?", a: "A chatbot answers questions. An agent also takes actions: it books, updates, follows up and works across your tools." },
      { q: "Can a voice agent answer my business phone?", a: "Yes. Voice agents can answer calls, take messages, book appointments and transfer to a person when needed." },
      { q: "Do I stay in control of what the agent does?", a: "Yes. You set the rules, the limits and the handoff points. The agent only does what you approve." },
    ],
  },
  {
    id: "ai-ml", slug: "ai-ml", image: "/images/service-ai-ml.jpg", num: "07", icon: BrainCircuit, title: "AI & Machine Learning",
    tag: "Models that solve real problems",
    desc: "From data to deployed models. We build, train and ship machine learning systems that deliver measurable value.",
    long: "Machine learning only matters when it works on your real data. We take a problem, look at the data honestly, build and test a model, and ship it as something you can use - not as a notebook that never leaves the lab.",
    items: ["Custom ML / DL models", "Computer vision", "NLP and LLM apps", "RAG pipelines", "Data analysis and BI", "Model deployment"],
    tools: ["PyTorch", "TensorFlow", "scikit-learn", "LangChain", "Power BI"],
    faqs: [
      { q: "How do we start?", a: "Tell us about your idea through the Contact page or WhatsApp. We talk through the goal, the audience and what success looks like, then agree on scope before any work begins." },
      { q: "What if my data is messy or incomplete?", a: "We look at it first and tell you honestly what is possible with it. If more data is needed, we say so before any modelling starts." },
      { q: "Do I own the model and the code?", a: "Yes. Everything we build for you, including the model and the code, is yours." },
      { q: "How do I use the model once it is built?", a: "We deploy it as an API, a dashboard or a tool inside your existing system, so your team can use it without touching code." },
    ],
  },
  {
    id: "automation", slug: "ai-tools-automation", image: "/images/service-automation.jpg", num: "08", icon: Workflow, title: "AI Tools & Automation",
    tag: "Small tools that save hours",
    desc: "Small AI tools, automations, prototypes and MVPs: a working version first, then iterate based on real use.",
    long: "The best automations are small: one repetitive task, done by a tool instead of by hand. We start with a working version of the most painful task, then add more once it proves itself in real use.",
    items: ["Custom AI tools", "Workflow automation", "Prototypes and MVPs", "API integrations", "Data pipelines", "Scripting and automation"],
    tools: ["Python", "FastAPI", "APIs", "PostgreSQL", "PyTorch", "Node.js"],
    faqs: [
      { q: "How do we start?", a: "Tell us about your idea through the Contact page or WhatsApp. We talk through the goal, the audience and what success looks like, then agree on scope before any work begins." },
      { q: "What kind of tasks can be automated?", a: "Repetitive work like data entry, report generation, file handling and routine messages between tools you already use." },
      { q: "Do I need technical knowledge to use the tools?", a: "No. The tools are built for your team to use directly, and we show you how they work." },
      { q: "What if an automation breaks?", a: "Support is included, and we fix anything we built." },
    ],
  },
];

export const categories = [
  {
    id: "website-development", slug: "website-development", title: "Website Development",
    tag: "Websites, redesigns and web apps",
    desc: "Fast, beautiful websites and web apps that look sharp on every device and turn visitors into customers.",
    long: "Your website is often the first thing a customer sees. We build sites that load fast, look sharp on every screen and make it obvious what to do next - from a simple business site to a full web app with dashboards. WordPress, Shopify, React or HTML/CSS: we pick the stack that fits your budget and your plans, and we handle the technical setup - speed, SEO basics and hosting - for you.",
    image: "/images/category-website-development.jpg",
    services: ["websites", "redesign", "web-apps"],
    benefits: [
      "Fast loading and mobile-first on every page",
      "SEO basics and speed tuning included",
      "WordPress, Shopify, React or HTML/CSS - the stack that fits you",
      "Hosting and domain setup handled for you",
      "Clear calls to action that turn visitors into customers",
    ],
    faqs: [services[1].faqs[1], services[2].faqs[1], services[3].faqs[1], services[1].faqs[3]],
  },
  {
    id: "ai-assistants", slug: "ai-assistants", title: "AI Assistants",
    tag: "Chatbots and agents that talk to your customers",
    desc: "AI chatbots and voice agents that answer from your own content, book appointments and hand over to a human when needed.",
    long: "Customers expect an answer right away, even outside office hours. Our assistants answer from your own content - your docs, pages and FAQs - on your website or WhatsApp, and our voice agents answer calls, book appointments and follow up with leads. You set the rules and the limits, and a human takes over whenever one is needed.",
    image: "/images/category-ai-assistants.jpg",
    services: ["chatbots", "agents"],
    benefits: [
      "Answers from your own content, not guesswork",
      "Website chat and WhatsApp, plus phone calls with voice agents",
      "Books appointments and follows up with leads",
      "Human handoff when a person is needed",
      "Multi-language replies that match how your visitors write",
    ],
    faqs: [services[4].faqs[1], services[5].faqs[1], services[5].faqs[2], services[4].faqs[3]],
  },
  {
    id: "ai-automation", slug: "ai-automation", title: "AI & Automation",
    tag: "Machine learning and tools that save hours",
    desc: "Custom AI models, tools and automations that do real work on your data - built, tested and shipped.",
    long: "AI only matters when it works on your real data. We build custom models, small AI tools and automations that take over repetitive work - from data entry and reports to full machine learning systems. We start with a working version of the most painful task, then add more once it proves itself. Everything we build, including the model and the code, is yours.",
    image: "/images/category-ai-automation.jpg",
    services: ["ai-web", "ai-ml", "automation"],
    benefits: [
      "Built and tested on your real data",
      "Deployed as tools your team can use without code",
      "You own the model and the code",
      "Start small with a working version, then iterate",
      "Support included after launch",
    ],
    faqs: [services[0].faqs[3], services[6].faqs[1], services[6].faqs[2], services[7].faqs[1]],
  },
];

export const serviceExtras = {
  "ai-web": {
    packages: [
      { name: "Basic", delivery: "1-2 weeks", revisions: "1 revision", feats: ["1-page AI web app", "Chatbot widget", "Responsive design", "Basic SEO setup", "7 days support"] },
      { name: "Standard", hot: true, delivery: "3-4 weeks", revisions: "2 revisions", feats: ["Everything in Basic", "Multi-page app + API", "Admin dashboard", "AI features on your data", "30 days support"] },
      { name: "Premium", delivery: "6 weeks", revisions: "3 revisions", feats: ["Everything in Standard", "Custom AI features", "Cloud deployment", "Analytics setup", "Priority support"] },
    ],
    requirements: ["A short description of the product and what it should do", "Any content, accounts or examples of products you like", "Access to any tools or data the product should connect to"],
  },
  "websites": {
    packages: [
      { name: "Basic", delivery: "1 week", revisions: "1 revision", feats: ["Up to 5 pages", "Responsive design", "Contact form", "Basic SEO setup", "7 days support"] },
      { name: "Standard", hot: true, delivery: "2 weeks", revisions: "2 revisions", feats: ["Everything in Basic", "Custom design", "CMS you can edit", "Speed tuning", "30 days support"] },
      { name: "Premium", delivery: "3-4 weeks", revisions: "3 revisions", feats: ["Everything in Standard", "E-commerce store", "Custom features", "Analytics setup", "Priority support"] },
    ],
    requirements: ["Your text content, logo and images (or we help you put them together)", "Domain and hosting access, or we set it up for you", "One or two websites you like as examples"],
  },
  "redesign": {
    packages: [
      { name: "Basic", delivery: "1 week", revisions: "1 revision", feats: ["Homepage + 3 pages", "Modern design refresh", "Mobile fixes", "Content kept intact", "7 days support"] },
      { name: "Standard", hot: true, delivery: "2-3 weeks", revisions: "2 revisions", feats: ["Everything in Basic", "Full redesign up to 10 pages", "Mobile-first rebuild", "SEO and redirects kept", "30 days support"] },
      { name: "Premium", delivery: "4 weeks", revisions: "3 revisions", feats: ["Everything in Standard", "Conversion review", "Speed optimisation", "Analytics setup", "Priority support"] },
    ],
    requirements: ["Access to your current website and hosting", "Your content, logo and brand material", "What you want to keep, and what is not working today"],
  },
  "web-apps": {
    packages: [
      { name: "Basic", delivery: "2 weeks", revisions: "1 revision", feats: ["Single dashboard", "1 data source", "Tables and charts", "Responsive design", "7 days support"] },
      { name: "Standard", hot: true, delivery: "3-4 weeks", revisions: "2 revisions", feats: ["Everything in Basic", "Multiple views", "Auth and user accounts", "2-3 data sources", "30 days support"] },
      { name: "Premium", delivery: "6 weeks", revisions: "3 revisions", feats: ["Everything in Standard", "Roles and permissions", "API integrations", "Cloud deployment", "Priority support"] },
    ],
    requirements: ["A description of the data and the workflow", "Access to your databases, spreadsheets or APIs", "Who will use it, and what each role should see"],
  },
  "chatbots": {
    packages: [
      { name: "Basic", delivery: "1 week", revisions: "1 revision", feats: ["Website chat widget", "FAQ-based answers", "Contact handoff", "Basic setup", "7 days support"] },
      { name: "Standard", hot: true, delivery: "2 weeks", revisions: "2 revisions", feats: ["Everything in Basic", "Trained on your docs and pages", "WhatsApp integration", "Multi-language replies", "30 days support"] },
      { name: "Premium", delivery: "3-4 weeks", revisions: "3 revisions", feats: ["Everything in Standard", "Human handoff flows", "Conversation analytics", "Ongoing tuning", "Priority support"] },
    ],
    requirements: ["Your docs, pages, FAQs or product information", "Where the assistant should live: website, WhatsApp, or both", "How it should hand over to a human"],
  },
  "agents": {
    packages: [
      { name: "Basic", delivery: "2 weeks", revisions: "1 revision", feats: ["Voice agent for 1 workflow", "Call answering", "Message taking", "Basic setup", "7 days support"] },
      { name: "Standard", hot: true, delivery: "3-4 weeks", revisions: "2 revisions", feats: ["Everything in Basic", "Chat + voice", "Appointment booking", "CRM integration", "30 days support"] },
      { name: "Premium", delivery: "6 weeks", revisions: "3 revisions", feats: ["Everything in Standard", "Multiple agents", "Full phone handling", "Tool integrations", "Priority support"] },
    ],
    requirements: ["What the agent should do: answer calls, book, follow up", "Your calendar, CRM or tools it should connect to", "The rules, limits and handoff points you want"],
  },
  "ai-ml": {
    packages: [
      { name: "Basic", delivery: "2-3 weeks", revisions: "1 revision", feats: ["Data review", "Prototype model", "Results report", "Honest feasibility note", "7 days support"] },
      { name: "Standard", hot: true, delivery: "4-6 weeks", revisions: "2 revisions", feats: ["Everything in Basic", "Trained model", "API deployment", "Basic dashboard", "30 days support"] },
      { name: "Premium", delivery: "8 weeks", revisions: "3 revisions", feats: ["Everything in Standard", "Full ML system", "Dashboard and monitoring", "Documentation", "Priority support"] },
    ],
    requirements: ["A description of the problem and the data you have", "Access to your data, or a sample of it", "How you want to use the model once it is built"],
  },
  "automation": {
    packages: [
      { name: "Basic", delivery: "1 week", revisions: "1 revision", feats: ["1 workflow automated", "1 tool integration", "Run instructions", "Basic setup", "7 days support"] },
      { name: "Standard", hot: true, delivery: "2-3 weeks", revisions: "2 revisions", feats: ["Everything in Basic", "3 workflows", "Multiple integrations", "Error alerts", "30 days support"] },
      { name: "Premium", delivery: "4-6 weeks", revisions: "3 revisions", feats: ["Everything in Standard", "Custom AI tool", "Data pipelines", "API integrations", "Priority support"] },
    ],
    requirements: ["Which repetitive task hurts most", "The tools involved and access to them", "An example of the task done by hand today"],
  },
};

export const stats = [
  { to: 50, suffix: "+", label: "Projects delivered" },
  { to: 30, suffix: "+", label: "Happy clients" },
  { to: 15, suffix: "+", label: "AI models deployed" },
  { to: 99, suffix: "%", label: "Client satisfaction" },
];

export const process = [
  { n: "01", t: "Discover", d: "We learn your goals, audience and needs." },
  { n: "02", t: "Plan", d: "Scope, timeline and design direction." },
  { n: "03", t: "Build", d: "Design, development and testing with regular updates." },
  { n: "04", t: "Launch", d: "Go live, then support and optimize." },
];

export const packages = [
  { name: "Starter", hot: false, feats: ["Up to 5 pages", "Responsive design", "Basic SEO setup", "7 days support"] },
  { name: "Growth", hot: true, feats: ["Everything in Starter", "Custom features / CMS", "Chatbot setup", "30 days support"] },
  { name: "Premium", hot: false, feats: ["Everything in Growth", "AI / ML integration", "Automation and APIs", "Priority support"] },
];

export const marqueeItems = ["React", "Next.js", "Node.js", "Python", "FastAPI", "PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "PostgreSQL", "Flask", "Tailwind", "WordPress", "Shopify", "HTML/CSS"];
