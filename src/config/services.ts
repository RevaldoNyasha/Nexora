import {
	Boxes,
	Brain,
	Code2,
	Globe,
	MessageCircle,
	ShoppingCart,
	Workflow,
	type LucideIcon,
} from "lucide-react";

export type Service = {
	slug: string;
	title: string;
	tagline: string;
	description: string;
	features: string[];
	icon: LucideIcon;
};

export const services: Service[] = [
	{
		slug: "business-websites",
		title: "Business Websites",
		tagline: "A premium online presence that builds trust.",
		description:
			"Fast, responsive marketing websites that make your business look credible and convert visitors into customers.",
		features: [
			"Custom, on-brand design",
			"SEO & performance optimised",
			"Mobile-first & responsive",
			"Easy content management",
		],
		icon: Globe,
	},
	{
		slug: "e-commerce",
		title: "E-commerce Websites",
		tagline: "Sell online with confidence.",
		description:
			"Complete online stores with secure checkout, inventory sync, and payment integrations built to scale with your sales.",
		features: [
			"Secure payments & checkout",
			"Product & inventory management",
			"Order & delivery tracking",
			"Analytics & reporting",
		],
		icon: ShoppingCart,
	},
	{
		slug: "crm-systems",
		title: "CRM Systems",
		tagline: "Know your customers, close more deals.",
		description:
			"Customer relationship platforms that centralise leads, track your pipeline, and automate follow-ups.",
		features: [
			"Lead & pipeline management",
			"Customer 360 profiles",
			"Automated follow-ups",
			"Sales dashboards",
		],
		icon: Boxes,
	},
	{
		slug: "business-systems",
		title: "Business Systems",
		tagline: "Inventory, POS, and operations — unified.",
		description:
			"Inventory, POS, and management systems tailored to how your business actually runs, replacing spreadsheets and guesswork.",
		features: [
			"Inventory & stock control",
			"Point of Sale (POS)",
			"Role-based access",
			"Real-time reporting",
		],
		icon: Boxes,
	},
	{
		slug: "whatsapp-chatbots",
		title: "WhatsApp Chatbots",
		tagline: "Automate conversations where customers already are.",
		description:
			"Smart WhatsApp chatbots that answer FAQs, capture leads, and handle bookings 24/7 on the world's most-used app.",
		features: [
			"24/7 automated replies",
			"Lead capture & booking",
			"Order & support flows",
			"Human hand-off",
		],
		icon: MessageCircle,
	},
	{
		slug: "ai-solutions",
		title: "AI Assistants",
		tagline: "Put AI to work inside your business.",
		description:
			"Custom AI assistants that draft, summarise, answer, and act — trained on your data and integrated into your workflow.",
		features: [
			"Trained on your content",
			"Natural conversations",
			"Workflow integration",
			"Secure & private",
		],
		icon: Brain,
	},
	{
		slug: "business-automation",
		title: "Business Automation",
		tagline: "Remove repetitive work, keep the growth.",
		description:
			"Connect your tools and automate the manual steps — invoicing, reminders, data entry, and reporting run themselves.",
		features: [
			"Workflow automation",
			"App & API integrations",
			"Scheduled reports",
			"Error alerts",
		],
		icon: Workflow,
	},
	{
		slug: "custom-development",
		title: "Custom Software",
		tagline: "Built precisely for your business.",
		description:
			"When off-the-shelf won't do, we design and build bespoke software around your exact processes and goals.",
		features: [
			"Tailored to your workflow",
			"Scalable architecture",
			"Ongoing support",
			"Full ownership",
		],
		icon: Code2,
	},
];
