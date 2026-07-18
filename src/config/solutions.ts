import {
	Building2,
	Bus,
	ClipboardList,
	GraduationCap,
	HeartPulse,
	MessageCircle,
	Package,
	ScanBarcode,
	Users,
	Workflow,
	type LucideIcon,
} from "lucide-react";

export type Solution = {
	slug: string;
	title: string;
	summary: string;
	outcome: string;
	icon: LucideIcon;
	tagline: string;
	description: string;
	problem: string;
	features: string[];
	benefits: string[];
};

export const solutions: Solution[] = [
	{
		slug: "crm",
		title: "CRM System",
		summary:
			"Centralise leads, customers, and your sales pipeline with automated follow-ups.",
		outcome: "Never lose a lead again",
		icon: Users,
		tagline: "Turn contacts into customers, consistently.",
		description:
			"A customer relationship platform that keeps every lead, conversation, and deal in one place — so your team always knows the next step.",
		problem:
			"Leads slip through the cracks when they live in inboxes, notebooks, and spreadsheets. Follow-ups get forgotten and no one has a clear view of the pipeline.",
		features: [
			"Lead capture from web forms, WhatsApp, and email",
			"Visual sales pipeline with drag-and-drop stages",
			"Customer 360 profiles with full history",
			"Automated reminders and follow-up sequences",
			"Tasks, notes, and team assignments",
			"Sales dashboards and conversion reports",
		],
		benefits: [
			"Respond to leads faster",
			"Close a higher share of deals",
			"Forecast revenue with confidence",
			"Onboard new sales staff in minutes",
		],
	},
	{
		slug: "inventory",
		title: "Inventory System",
		summary:
			"Track stock in real time across locations with low-stock alerts and reporting.",
		outcome: "Always know your stock",
		icon: Package,
		tagline: "Real-time stock control without the guesswork.",
		description:
			"Know exactly what you have, where it is, and when to reorder — across every location and channel, in real time.",
		problem:
			"Manual stock counts are slow and error-prone. Overstocking ties up cash while stockouts lose sales, and no one trusts the numbers.",
		features: [
			"Real-time stock levels across warehouses and stores",
			"Barcode and SKU management",
			"Low-stock and reorder alerts",
			"Purchase orders and supplier tracking",
			"Stock transfers and adjustments",
			"Valuation and movement reports",
		],
		benefits: [
			"Free up cash tied in excess stock",
			"Stop losing sales to stockouts",
			"Cut hours of manual counting",
			"Make confident purchasing decisions",
		],
	},
	{
		slug: "pos",
		title: "POS System",
		summary:
			"Fast point-of-sale with receipts, payments, and daily sales reporting.",
		outcome: "Sell faster, reconcile easily",
		icon: ScanBarcode,
		tagline: "A checkout your staff will actually enjoy.",
		description:
			"A fast, reliable point-of-sale that handles sales, receipts, and payments — and syncs straight into your inventory and reports.",
		problem:
			"Slow checkouts frustrate customers, and end-of-day reconciliation eats time when sales, stock, and cash don't talk to each other.",
		features: [
			"Fast barcode and touch-screen checkout",
			"Multiple payment methods and split payments",
			"Printed and digital receipts",
			"Live inventory sync on every sale",
			"Shift, cashier, and cash-drawer tracking",
			"Daily sales and Z-reports",
		],
		benefits: [
			"Shorter queues, happier customers",
			"Accurate stock after every sale",
			"Effortless daily reconciliation",
			"Clear view of your best sellers",
		],
	},
	{
		slug: "school-management",
		title: "School Management",
		summary:
			"Students, attendance, grades, fees, and parent communication in one portal.",
		outcome: "Run your school with clarity",
		icon: GraduationCap,
		tagline: "One portal for students, staff, and parents.",
		description:
			"Manage enrolment, attendance, grades, fees, and communication in a single secure system built for schools of any size.",
		problem:
			"Paperwork, disconnected spreadsheets, and manual fee tracking make it hard to get a clear picture of students, staff, and finances.",
		features: [
			"Student enrolment and records",
			"Attendance and timetable management",
			"Grades, report cards, and exams",
			"Fee invoicing and payment tracking",
			"Parent and teacher portals",
			"Announcements and messaging",
		],
		benefits: [
			"Less admin, more teaching time",
			"Transparent fees and payments",
			"Keep parents informed automatically",
			"Reliable records at your fingertips",
		],
	},
	{
		slug: "hospital-system",
		title: "Hospital System",
		summary:
			"Patients, appointments, records, billing, and pharmacy — securely managed.",
		outcome: "Care with less paperwork",
		icon: HeartPulse,
		tagline: "Spend less time on admin, more on patients.",
		description:
			"A secure system for patient records, appointments, billing, and pharmacy — connecting your clinic or hospital's daily operations.",
		problem:
			"Paper records and disconnected tools slow down care, create billing errors, and make it hard to keep patient information safe and accessible.",
		features: [
			"Patient registration and medical records",
			"Appointment scheduling and queues",
			"Billing, invoicing, and insurance",
			"Pharmacy and stock management",
			"Lab results and prescriptions",
			"Role-based access and audit logs",
		],
		benefits: [
			"Faster, smoother patient journeys",
			"Accurate billing and fewer errors",
			"Secure, searchable records",
			"Better coordination across departments",
		],
	},
	{
		slug: "property-management",
		title: "Property Management",
		summary:
			"Manage units, tenants, leases, rent collection, and maintenance requests.",
		outcome: "Collect rent on autopilot",
		icon: Building2,
		tagline: "Every unit, tenant, and payment in one place.",
		description:
			"Manage properties, tenants, leases, and rent collection with automated reminders and a clear view of what's owed and what's due.",
		problem:
			"Chasing rent, tracking leases, and juggling maintenance requests across properties is time-consuming and easy to get wrong.",
		features: [
			"Property and unit management",
			"Tenant profiles and lease tracking",
			"Automated rent invoicing and reminders",
			"Online payment tracking",
			"Maintenance request workflow",
			"Occupancy and income reports",
		],
		benefits: [
			"Get paid on time, every time",
			"Never miss a lease renewal",
			"Resolve maintenance faster",
			"See portfolio performance at a glance",
		],
	},
	{
		slug: "fleet-management",
		title: "Fleet Management",
		summary:
			"Track vehicles, drivers, trips, fuel, and maintenance schedules in one place.",
		outcome: "Keep every vehicle accountable",
		icon: Bus,
		tagline: "Full visibility over every vehicle and driver.",
		description:
			"Track vehicles, drivers, trips, fuel, and maintenance so you can cut costs and keep your fleet running reliably.",
		problem:
			"Without a single system, fuel costs creep up, maintenance gets missed, and it's hard to hold trips and drivers accountable.",
		features: [
			"Vehicle and driver records",
			"Trip logging and assignments",
			"Fuel consumption tracking",
			"Maintenance and service schedules",
			"Document and licence expiry alerts",
			"Cost and utilisation reports",
		],
		benefits: [
			"Lower fuel and maintenance costs",
			"Fewer breakdowns and surprises",
			"Accountability for every trip",
			"Extend the life of your vehicles",
		],
	},
	{
		slug: "customer-portal",
		title: "Customer Portal",
		summary:
			"Give customers a self-service portal for orders, tickets, and documents.",
		outcome: "Serve customers 24/7",
		icon: ClipboardList,
		tagline: "Let customers help themselves, anytime.",
		description:
			"A branded self-service portal where customers track orders, raise tickets, access documents, and manage their account — day or night.",
		problem:
			"Support teams get buried in repetitive questions, and customers get frustrated waiting for information they could access themselves.",
		features: [
			"Secure customer login and accounts",
			"Order and request tracking",
			"Support tickets and messaging",
			"Document and invoice access",
			"Knowledge base and FAQs",
			"Notifications and status updates",
		],
		benefits: [
			"Cut repetitive support requests",
			"Happier, more independent customers",
			"Support available around the clock",
			"A more professional brand experience",
		],
	},
	{
		slug: "whatsapp-solutions",
		title: "WhatsApp Solutions",
		summary:
			"Chatbots and automations for sales, support, and bookings on WhatsApp.",
		outcome: "Automate your busiest channel",
		icon: MessageCircle,
		tagline: "Meet customers where they already are.",
		description:
			"Smart WhatsApp chatbots and automations that answer questions, capture leads, and take bookings 24/7 — with a human hand-off when it matters.",
		problem:
			"Customers expect instant replies on WhatsApp, but answering every message manually is impossible and slow, especially after hours.",
		features: [
			"24/7 automated replies and menus",
			"Lead capture and qualification",
			"Booking and order flows",
			"Broadcast and follow-up messages",
			"Seamless hand-off to a human agent",
			"Integration with your CRM and systems",
		],
		benefits: [
			"Reply instantly, day and night",
			"Capture more leads automatically",
			"Reduce your support workload",
			"Sell and book directly in chat",
		],
	},
	{
		slug: "business-automation",
		title: "Business Automation",
		summary:
			"Connect your tools and automate invoicing, reminders, and reporting.",
		outcome: "Reclaim hours every week",
		icon: Workflow,
		tagline: "Let the repetitive work run itself.",
		description:
			"We connect your existing tools and automate the manual steps — invoicing, reminders, data entry, and reporting — so your team focuses on real work.",
		problem:
			"Teams waste hours every week on repetitive, manual tasks that are slow, boring, and prone to costly mistakes.",
		features: [
			"Workflow automation across your tools",
			"App and API integrations",
			"Automated invoicing and reminders",
			"Scheduled reports and syncs",
			"Data entry and enrichment",
			"Error alerts and monitoring",
		],
		benefits: [
			"Save hours of manual work weekly",
			"Fewer human errors",
			"Faster, more consistent processes",
			"Scale without adding headcount",
		],
	},
];

export function getSolution(slug: string) {
	return solutions.find((s) => s.slug === slug);
}
