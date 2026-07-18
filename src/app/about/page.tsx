import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Rocket } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Process } from "@/components/sections/process";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Cta } from "@/components/sections/cta";
import { companyStats, companyValues } from "@/config/content";

export const metadata: Metadata = {
	title: "About",
	description:
		"Nexora Digital builds reliable, custom digital solutions for small and medium businesses — websites, business systems, WhatsApp automation, and AI.",
};

export default function AboutPage() {
	return (
		<>
			<PageHeader
				eyebrow="About Nexora Digital"
				title="We build business solutions, not just software"
				description="Nexora Digital is a software company helping small and medium businesses work smarter with modern, reliable, and genuinely custom digital tools."
			>
				<Button asChild size="lg">
					<Link href="/contact">
						Work with us
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
				<Button asChild size="lg" variant="outline">
					<Link href="/services">Our services</Link>
				</Button>
			</PageHeader>

			{/* Stats */}
			<Section className="pt-10">
				<Reveal>
					<dl className="grid grid-cols-2 gap-6 rounded-2xl border bg-card p-8 sm:grid-cols-4">
						{companyStats.map((s) => (
							<div key={s.label} className="text-center">
								<dt className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
									{s.value}
								</dt>
								<dd className="mt-1 text-sm text-muted-foreground">
									{s.label}
								</dd>
							</div>
						))}
					</dl>
				</Reveal>
			</Section>

			{/* Story */}
			<Section className="pt-0" muted>
				<div className="grid gap-12 lg:grid-cols-12 lg:items-center">
					<div className="lg:col-span-6">
						<SectionHeading
							align="left"
							eyebrow="Who we are"
							title="A team obsessed with reliable outcomes"
							description="We started Nexora Digital because too many small businesses were stuck with generic templates, disconnected tools, and software that broke the moment they grew."
						/>
						<div className="mt-6 space-y-4 text-muted-foreground">
							<p>
								We take a different approach. We learn how your business really
								works, then design and build solutions around it — the kind of
								software that saves you time, wins you customers, and scales as
								you grow.
							</p>
							<p>
								From a business website to a full management system, a WhatsApp
								chatbot, or an AI assistant, we bring the same standard of craft
								and care to every project.
							</p>
						</div>
					</div>

					{/* Mission & Vision */}
					<div className="grid gap-6 lg:col-span-6">
						<Reveal>
							<div className="rounded-2xl border bg-card p-7">
								<div className="flex size-11 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10">
									<Rocket className="size-5" />
								</div>
								<h3 className="mt-4 text-lg font-semibold">Our mission</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									To give small and medium businesses access to the same quality
									of software that powers the world&apos;s best companies —
									reliable, modern, and built for how they actually work.
								</p>
							</div>
						</Reveal>
						<Reveal delay={0.08}>
							<div className="rounded-2xl border bg-card p-7">
								<div className="flex size-11 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10">
									<Compass className="size-5" />
								</div>
								<h3 className="mt-4 text-lg font-semibold">Our vision</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									A world where every growing business, no matter its size, runs
									on digital solutions it can trust — and a partner it can count
									on to keep improving them.
								</p>
							</div>
						</Reveal>
					</div>
				</div>
			</Section>

			{/* Values */}
			<Section>
				<SectionHeading
					eyebrow="Our values"
					title="What we stand for"
					description="The principles behind every decision we make and every line of code we ship."
				/>
				<div className="mt-14 grid gap-6 sm:grid-cols-2">
					{companyValues.map((value, i) => {
						const Icon = value.icon;
						return (
							<Reveal key={value.title} delay={(i % 2) * 0.06}>
								<div className="flex h-full gap-4 rounded-2xl border bg-card p-6 transition-shadow duration-300 hover:shadow-lg">
									<div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10">
										<Icon className="size-5" />
									</div>
									<div>
										<h3 className="font-semibold text-foreground">
											{value.title}
										</h3>
										<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
											{value.description}
										</p>
									</div>
								</div>
							</Reveal>
						);
					})}
				</div>
			</Section>

			<Process />
			<WhyChooseUs />
			<Cta />
		</>
	);
}
