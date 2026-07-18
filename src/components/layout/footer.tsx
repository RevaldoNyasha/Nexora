import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import { services } from "@/config/services";
import { solutions } from "@/config/solutions";
import { Logo } from "./logo";

const company = [
	{ title: "About", href: "/about" },
	{ title: "Services", href: "/services" },
	{ title: "Solutions", href: "/solutions" },
	{ title: "Portfolio", href: "/portfolio" },
	{ title: "Contact", href: "/contact" },
];

export function Footer() {
	return (
		<footer className="border-t bg-secondary/40">
			<div className="mx-auto w-full max-w-screen-xl px-6 py-16 lg:px-8">
				<div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-6">
					{/* Brand */}
					<div className="col-span-2 lg:col-span-2">
						<Logo />
						<p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
							{siteConfig.tagline}
						</p>
						<ul className="mt-6 space-y-3 text-sm">
							<li>
								<a
									href={siteConfig.contact.phoneHref}
									className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
								>
									<Phone className="size-4 text-brand" />
									{siteConfig.contact.phoneDisplay}
								</a>
							</li>
							<li>
								<a
									href={`mailto:${siteConfig.contact.email}`}
									className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
								>
									<Mail className="size-4 text-brand" />
									{siteConfig.contact.email}
								</a>
							</li>
							<li>
								<a
									href={siteConfig.contact.whatsappHref}
									target="_blank"
									className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
								>
									<MessageCircle className="size-4 text-brand" />
									Chat on WhatsApp
								</a>
							</li>
							<li className="flex items-center gap-2.5 text-muted-foreground">
								<MapPin className="size-4 text-brand" />
								{siteConfig.contact.location}
							</li>
						</ul>
					</div>

					{/* Company */}
					<div>
						<h3 className="text-sm font-semibold text-foreground">Company</h3>
						<ul className="mt-4 space-y-3 text-sm">
							{company.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										className="text-muted-foreground transition-colors hover:text-foreground"
									>
										{item.title}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Services */}
					<div>
						<h3 className="text-sm font-semibold text-foreground">Services</h3>
						<ul className="mt-4 space-y-3 text-sm">
							{services.slice(0, 6).map((s) => (
								<li key={s.slug}>
									<Link
										href={`/services#${s.slug}`}
										className="text-muted-foreground transition-colors hover:text-foreground"
									>
										{s.title}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Solutions */}
					<div className="col-span-2 md:col-span-1">
						<h3 className="text-sm font-semibold text-foreground">Solutions</h3>
						<ul className="mt-4 space-y-3 text-sm">
							{solutions.slice(0, 6).map((s) => (
								<li key={s.slug}>
									<Link
										href={`/solutions/${s.slug}`}
										className="text-muted-foreground transition-colors hover:text-foreground"
									>
										{s.title}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className="mt-14 flex flex-col items-center justify-between gap-4 border-t pt-8 text-sm text-muted-foreground sm:flex-row">
					<p>
						© {new Date().getFullYear()} {siteConfig.name}. All rights
						reserved.
					</p>
					<p className="text-xs">{siteConfig.contact.hours}</p>
				</div>
			</div>
		</footer>
	);
}
