import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/sections/service-card";
import { Cta } from "@/components/sections/cta";
import { services } from "@/config/services";

export const metadata: Metadata = {
	title: "Services",
	description:
		"Business websites, e-commerce, CRM, business systems, WhatsApp chatbots, AI assistants, automation, and custom software — built for SMEs by Nexora Digital.",
};

export default function ServicesPage() {
	return (
		<>
			<PageHeader
				eyebrow="Our services"
				title="Software that moves your business forward"
				description="From your online presence to the systems that run your operation, we design, build, and support it all — one reliable partner for every digital need."
			>
				<Button asChild size="lg">
					<Link href="/contact">
						Get a Free Quote
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
			</PageHeader>

			{/* Overview grid */}
			<Section className="pt-10">
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{services.map((service, i) => (
						<Reveal key={service.slug} delay={(i % 4) * 0.05}>
							<ServiceCard
								service={service}
								href={`#${service.slug}`}
								showFeatures={false}
								className="h-full"
							/>
						</Reveal>
					))}
				</div>
			</Section>

			{/* Detailed anchored sections */}
			<div className="border-t">
				{services.map((service, i) => {
					const Icon = service.icon;
					const reversed = i % 2 === 1;
					return (
						<section
							key={service.slug}
							id={service.slug}
							className={cn(
								"scroll-mt-24 border-b",
								i % 2 === 1 && "bg-secondary/50",
							)}
						>
							<div className="mx-auto grid w-full max-w-screen-xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
								<Reveal className={cn(reversed && "lg:order-2")}>
									<div className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10">
										<Icon className="size-6" />
									</div>
									<h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
										{service.title}
									</h2>
									<p className="mt-2 text-base font-medium text-brand">
										{service.tagline}
									</p>
									<p className="mt-4 leading-relaxed text-muted-foreground">
										{service.description}
									</p>
									<div className="mt-6 flex flex-wrap gap-3">
										<Button asChild>
											<Link href="/contact">
												Start your project
												<ArrowRight className="ml-2 size-4" />
											</Link>
										</Button>
									</div>
								</Reveal>

								<Reveal delay={0.08} className={cn(reversed && "lg:order-1")}>
									<div className="rounded-2xl border bg-card p-7 shadow-sm">
										<h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
											What&apos;s included
										</h3>
										<ul className="mt-4 grid gap-3 sm:grid-cols-2">
											{service.features.map((f) => (
												<li key={f} className="flex items-start gap-2.5 text-sm">
													<Check className="mt-0.5 size-4 shrink-0 text-brand" />
													<span className="text-foreground">{f}</span>
												</li>
											))}
										</ul>
									</div>
								</Reveal>
							</div>
						</section>
					);
				})}
			</div>

			<Cta />
		</>
	);
}
