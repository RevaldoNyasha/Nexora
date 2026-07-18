export const siteConfig = {
	name: "Nexora Digital",
	shortName: "Nexora",
	url: "https://nexora.digital",
	ogImage: "https://nexora.digital/og.jpg",
	tagline: "We build reliable digital solutions that grow with your business.",
	description:
		"Nexora Digital is a software development company building modern, reliable, and custom digital solutions for SMEs — from business websites and e-commerce to CRM, POS, WhatsApp chatbots, AI assistants, and business automation.",
	// Contact — PLACEHOLDER values, replace with real details before launch.
	contact: {
		email: "nyasharevaldo@gmail.com",
		phoneDisplay: "+00 000 000 0000",
		phoneHref: "tel:+000000000000",
		whatsappDisplay: "+00 000 000 0000",
		// wa.me link (digits only, no +) — replace with real number
		whatsappHref: "https://wa.me/000000000000",
		location: "Your City, Your Country",
		hours: "Mon–Fri, 8:00 – 17:00",
	},
	links: {
		twitter: "#",
		linkedin: "#",
		github: "#",
		instagram: "#",
	},
} as const;

export type SiteConfig = typeof siteConfig;

export const mainNav: { title: string; href: string }[] = [
	{ title: "Home", href: "/" },
	{ title: "About", href: "/about" },
	{ title: "Services", href: "/services" },
	{ title: "Solutions", href: "/solutions" },
	{ title: "Portfolio", href: "/portfolio" },
	{ title: "Contact", href: "/contact" },
];
