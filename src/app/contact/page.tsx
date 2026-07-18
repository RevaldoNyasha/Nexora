import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/sections/contact-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
	title: "Contact",
	description:
		"Get in touch with Nexora Digital. Book a free consultation for your website, business system, WhatsApp automation, or AI project.",
};

const { contact } = siteConfig;

const details = [
	{
		icon: Phone,
		label: "Call us",
		value: contact.phoneDisplay,
		href: contact.phoneHref,
	},
	{
		icon: Mail,
		label: "Email us",
		value: contact.email,
		href: `mailto:${contact.email}`,
	},
	{
		icon: MessageCircle,
		label: "WhatsApp",
		value: "Chat with us instantly",
		href: contact.whatsappHref,
		external: true,
	},
	{
		icon: MapPin,
		label: "Location",
		value: contact.location,
	},
	{
		icon: Clock,
		label: "Business hours",
		value: contact.hours,
	},
];

export default function ContactPage() {
	return (
		<>
			<PageHeader
				eyebrow="Contact"
				title="Let's build something great together"
				description="Tell us about your project and we'll get back to you within one business day. Prefer to talk now? Message us on WhatsApp."
			/>

			<Section className="pt-10">
				<div className="grid gap-10 lg:grid-cols-12">
					{/* Details */}
					<div className="lg:col-span-5">
						<Reveal>
							<h2 className="text-xl font-semibold tracking-tight">
								Get in touch
							</h2>
							<p className="mt-2 text-sm text-muted-foreground">
								We&apos;re here to help you choose the right solution — no
								pressure, no jargon.
							</p>

							<ul className="mt-6 space-y-3">
								{details.map((d) => {
									const Icon = d.icon;
									const content = (
										<div className="flex items-center gap-4 rounded-xl border bg-card p-4 transition-colors hover:border-brand/30">
											<div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10">
												<Icon className="size-5" />
											</div>
											<div>
												<div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
													{d.label}
												</div>
												<div className="text-sm font-medium text-foreground">
													{d.value}
												</div>
											</div>
										</div>
									);
									return (
										<li key={d.label}>
											{d.href ? (
												<a
													href={d.href}
													target={d.external ? "_blank" : undefined}
													className="block"
												>
													{content}
												</a>
											) : (
												content
											)}
										</li>
									);
								})}
							</ul>

							<Button asChild size="lg" className="mt-6 w-full">
								<a href={contact.whatsappHref} target="_blank">
									<MessageCircle className="mr-2 size-4" />
									Chat on WhatsApp
								</a>
							</Button>

							{/* Map placeholder */}
							<div className="mt-6 overflow-hidden rounded-2xl border">
								<div className="relative flex h-48 items-center justify-center bg-secondary/60">
									<div
										aria-hidden
										className="absolute inset-0 bg-grid opacity-50"
									/>
									<div className="relative flex flex-col items-center gap-2 text-muted-foreground">
										<MapPin className="size-6 text-brand" />
										<span className="text-sm font-medium">
											{contact.location}
										</span>
										<span className="text-xs">Map coming soon</span>
									</div>
								</div>
							</div>
						</Reveal>
					</div>

					{/* Form */}
					<div className="lg:col-span-7">
						<Reveal delay={0.08}>
							<ContactForm />
						</Reveal>
					</div>
				</div>
			</Section>
		</>
	);
}
