import {
	Gauge,
	Handshake,
	Headphones,
	Layers,
	Lightbulb,
	ShieldCheck,
	Sparkles,
	Target,
	TrendingUp,
	type LucideIcon,
} from "lucide-react";

/* ---------- Why choose us ---------- */
export type Reason = {
	title: string;
	description: string;
	icon: LucideIcon;
};

export const whyChooseUs: Reason[] = [
	{
		title: "Reliable by design",
		description:
			"We build solutions that keep running — tested, monitored, and supported long after launch.",
		icon: ShieldCheck,
	},
	{
		title: "Built to scale",
		description:
			"Your systems grow with your business, from your first customer to your thousandth.",
		icon: TrendingUp,
	},
	{
		title: "Fast & modern",
		description:
			"Clean, performant products using the same technology trusted by the world's best teams.",
		icon: Gauge,
	},
	{
		title: "Genuinely custom",
		description:
			"No generic templates. Everything is shaped around how your business actually works.",
		icon: Layers,
	},
	{
		title: "AI-ready",
		description:
			"We bring automation and AI into your workflow so your team focuses on what matters.",
		icon: Sparkles,
	},
	{
		title: "Real support",
		description:
			"A dedicated partner you can reach — quick responses and ongoing improvements.",
		icon: Headphones,
	},
];

/* ---------- Company values (About) ---------- */
export const companyValues: Reason[] = [
	{
		title: "Reliability first",
		description:
			"We build things that keep working. Quality, testing, and support are not afterthoughts — they're the point.",
		icon: ShieldCheck,
	},
	{
		title: "Real partnership",
		description:
			"Your goals become our goals. We're honest about trade-offs and invested in your results, not just the deliverable.",
		icon: Handshake,
	},
	{
		title: "Practical innovation",
		description:
			"We use modern tech and AI where it genuinely helps — never complexity for its own sake.",
		icon: Lightbulb,
	},
	{
		title: "Clarity & focus",
		description:
			"Clean design, clear communication, and solutions shaped around what your business actually needs.",
		icon: Target,
	},
];

export const companyStats = [
	{ value: "13+", label: "Solutions we deliver" },
	{ value: "8", label: "Industries served" },
	{ value: "24/7", label: "Automation & AI" },
	{ value: "100%", label: "Custom-built" },
];

/* ---------- Industries ---------- */
export const industries: string[] = [
	"Retail & E-commerce",
	"Healthcare",
	"Education",
	"Real Estate",
	"Logistics & Fleet",
	"Hospitality",
	"Professional Services",
	"Manufacturing",
];

/* ---------- Development process ---------- */
export type ProcessStep = {
	step: string;
	title: string;
	description: string;
};

export const processSteps: ProcessStep[] = [
	{
		step: "01",
		title: "Discover",
		description:
			"We learn your business, goals, and challenges to define exactly what success looks like.",
	},
	{
		step: "02",
		title: "Design",
		description:
			"We map the experience and design clean, intuitive interfaces aligned to your brand.",
	},
	{
		step: "03",
		title: "Build",
		description:
			"We develop your solution in focused iterations, keeping you in the loop at every step.",
	},
	{
		step: "04",
		title: "Launch & grow",
		description:
			"We deploy, train your team, and keep improving as your business evolves.",
	},
];

/* ---------- Testimonials (sample / placeholder) ---------- */
export type Testimonial = {
	quote: string;
	name: string;
	role: string;
	initials: string;
};

export const testimonials: Testimonial[] = [
	{
		quote:
			"Nexora replaced our spreadsheets with a system that just works. Our team saves hours every single day.",
		name: "A. Moyo",
		role: "Operations Lead, Retail SME",
		initials: "AM",
	},
	{
		quote:
			"The WhatsApp chatbot handles most of our enquiries automatically. It paid for itself within weeks.",
		name: "T. Ncube",
		role: "Founder, Services Company",
		initials: "TN",
	},
	{
		quote:
			"Professional, fast, and genuinely invested in our success. The website looks and feels premium.",
		name: "R. Dlamini",
		role: "Director, Property Firm",
		initials: "RD",
	},
	{
		quote:
			"They understood our workflow better than we did and built a POS that our staff actually enjoy using.",
		name: "K. Banda",
		role: "Owner, Hospitality Group",
		initials: "KB",
	},
];

/* ---------- Technologies ---------- */
export const technologies: string[] = [
	"Next.js",
	"React",
	"TypeScript",
	"Node.js",
	"Tailwind CSS",
	"PostgreSQL",
	"Python",
	"OpenAI",
	"WhatsApp API",
	"AWS",
	"Vercel",
	"Stripe",
];

/* ---------- FAQ ---------- */
export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
	{
		question: "How long does a project take?",
		answer:
			"Most business websites take 2–4 weeks, while custom systems typically run 4–12 weeks depending on scope. We'll give you a clear timeline after our first discovery call.",
	},
	{
		question: "How much does it cost?",
		answer:
			"Every project is scoped to your needs, so pricing varies. We offer a free consultation and a transparent quote — no surprises, no hidden fees.",
	},
	{
		question: "Do you work with small businesses?",
		answer:
			"Absolutely. SMEs are exactly who we build for. Our solutions are designed to be affordable, reliable, and to grow alongside your business.",
	},
	{
		question: "Will I own my software and data?",
		answer:
			"Yes. You own your product and your data in full. We can host and maintain it for you, or hand over everything to your team.",
	},
	{
		question: "Do you provide support after launch?",
		answer:
			"Yes. We offer ongoing support, maintenance, and improvements so your solution keeps performing as your business changes.",
	},
	{
		question: "Can you integrate with tools we already use?",
		answer:
			"In most cases, yes. We connect with payment providers, WhatsApp, accounting tools, and many other services through their APIs.",
	},
];
