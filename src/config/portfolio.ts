import {
	Building2,
	GraduationCap,
	MessageCircle,
	Package,
	ScanBarcode,
	ShoppingCart,
	type LucideIcon,
} from "lucide-react";

export type Project = {
	slug: string;
	title: string;
	category: string;
	icon: LucideIcon;
	summary: string;
	problem: string;
	solution: string;
	outcome: string;
	tech: string[];
};

/**
 * Sample showcase projects — illustrative of the kind of work Nexora delivers.
 * Replace with real case studies as they become available.
 */
export const projects: Project[] = [
	{
		slug: "retail-pos-inventory",
		title: "Retail POS & Inventory Platform",
		category: "Business Systems",
		icon: ScanBarcode,
		summary:
			"A unified POS and inventory system for a multi-branch retail business.",
		problem:
			"Separate tills and spreadsheets meant stock counts never matched and daily reconciliation took hours.",
		solution:
			"A single POS with live inventory sync, barcode checkout, and per-branch reporting dashboards.",
		outcome: "Reconciliation cut from hours to minutes, with stock accuracy up sharply.",
		tech: ["Next.js", "PostgreSQL", "Tailwind CSS", "Node.js"],
	},
	{
		slug: "ecommerce-store",
		title: "E-commerce Store & Checkout",
		category: "E-commerce",
		icon: ShoppingCart,
		summary:
			"A fast online store with secure payments and order tracking for an SME brand.",
		problem:
			"The brand relied on manual social-media orders with no payment or tracking, capping growth.",
		solution:
			"A performant storefront with secure checkout, inventory sync, and automated order notifications.",
		outcome: "Online orders became self-service and available 24/7.",
		tech: ["Next.js", "Stripe", "Tailwind CSS", "Vercel"],
	},
	{
		slug: "whatsapp-booking-bot",
		title: "WhatsApp Booking Chatbot",
		category: "WhatsApp & AI",
		icon: MessageCircle,
		summary:
			"A 24/7 WhatsApp chatbot that qualifies leads and books appointments.",
		problem:
			"Enquiries poured in after hours and were often missed, losing potential bookings.",
		solution:
			"An automated WhatsApp flow that answers FAQs, captures details, books slots, and hands off to staff.",
		outcome: "Most routine enquiries handled automatically, day and night.",
		tech: ["WhatsApp API", "Node.js", "OpenAI", "PostgreSQL"],
	},
	{
		slug: "school-portal",
		title: "School Management Portal",
		category: "Business Systems",
		icon: GraduationCap,
		summary:
			"Attendance, grades, and fee tracking with parent and teacher portals.",
		problem:
			"Attendance and fees were tracked on paper, making reporting slow and error-prone.",
		solution:
			"A central portal for records, attendance, grades, and fee invoicing with parent access.",
		outcome: "Admin time reduced and fee visibility improved for staff and parents.",
		tech: ["Next.js", "PostgreSQL", "Tailwind CSS", "TypeScript"],
	},
	{
		slug: "property-rent-system",
		title: "Property & Rent Management",
		category: "Business Systems",
		icon: Building2,
		summary:
			"Lease tracking and automated rent invoicing for a property portfolio.",
		problem:
			"Rent was chased manually and lease renewals were easy to miss across many units.",
		solution:
			"A system that tracks units and leases, and sends automated rent invoices and reminders.",
		outcome: "On-time payments improved with automated, consistent reminders.",
		tech: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
	},
	{
		slug: "inventory-automation",
		title: "Inventory & Reporting Automation",
		category: "Automation",
		icon: Package,
		summary:
			"Automated stock alerts and scheduled reports across warehouses.",
		problem:
			"Stockouts and overstocking were common because reordering relied on manual checks.",
		solution:
			"Automated low-stock alerts, reorder suggestions, and scheduled valuation reports.",
		outcome: "Fewer stockouts and less cash tied up in excess inventory.",
		tech: ["Python", "PostgreSQL", "Node.js", "AWS"],
	},
];

export const categories = [
	"All",
	"Business Systems",
	"E-commerce",
	"WhatsApp & AI",
	"Automation",
];
