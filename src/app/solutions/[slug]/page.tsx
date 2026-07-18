import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, MessageCircle, TriangleAlert } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Cta } from "@/components/sections/cta";
import { getSolution, solutions } from "@/config/solutions";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
	return solutions.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
	params,
}: {
	params: { slug: string };
}): Metadata {
	const solution = getSolution(params.slug);
	if (!solution) return { title: "Solution not found" };
	return {
		title: solution.title,
		description: solution.description,
	};
}

export default function SolutionDetailPage({
	params,
}: {
	params: { slug: string };
}) {
	const solution = getSolution(params.slug);
	if (!solution) notFound();

	const Icon = solution.icon;
	const others = solutions.filter((s) => s.slug !== solution.slug).slice(0, 3);

	return (
		<>
			<PageHeader eyebrow="Solution" title={solution.title} description={solution.description}>
				<Button asChild size="lg">
					<Link href="/contact">
						Get a Free Quote
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
				<Button asChild size="lg" variant="outline">
					<Link href={siteConfig.contact.whatsappHref} target="_blank">
						<MessageCircle className="mr-2 size-4" />
						Ask a question
					</Link>
				</Button>
			</PageHeader>

			<Section className="pt-10">
				<div className="grid gap-8 lg:grid-cols-12">
					{/* Left: problem + tagline */}
					<div className="lg:col-span-5">
						<Reveal className="rounded-2xl border bg-card p-7">
							<div className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10">
								<Icon className="size-6" />
							</div>
							<p className="mt-5 text-lg font-semibold text-brand">
								{solution.tagline}
							</p>

							<div className="mt-6 rounded-xl border border-amber-200/70 bg-amber-50 p-4">
								<div className="flex items-center gap-2 text-sm font-semibold text-amber-700">
									<TriangleAlert className="size-4" />
									The problem
								</div>
								<p className="mt-2 text-sm leading-relaxed text-amber-900/80">
									{solution.problem}
								</p>
							</div>

							<div className="mt-5">
								<h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
									Outcome
								</h3>
								<p className="mt-2 flex items-center gap-2 text-base font-medium text-foreground">
									<Check className="size-5 text-brand" />
									{solution.outcome}
								</p>
							</div>
						</Reveal>
					</div>

					{/* Right: features + benefits */}
					<div className="lg:col-span-7">
						<Reveal delay={0.08} className="rounded-2xl border bg-card p-7">
							<h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
								Key features
							</h3>
							<ul className="mt-4 grid gap-3 sm:grid-cols-2">
								{solution.features.map((f) => (
									<li key={f} className="flex items-start gap-2.5 text-sm">
										<Check className="mt-0.5 size-4 shrink-0 text-brand" />
										<span className="text-foreground">{f}</span>
									</li>
								))}
							</ul>
						</Reveal>

						<Reveal delay={0.12} className="mt-6 rounded-2xl border bg-card p-7">
							<h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
								What you gain
							</h3>
							<div className="mt-4 grid gap-3 sm:grid-cols-2">
								{solution.benefits.map((b) => (
									<div
										key={b}
										className="flex items-center gap-2.5 rounded-xl border bg-background p-3 text-sm font-medium text-foreground"
									>
										<span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
											<Check className="size-3.5" />
										</span>
										{b}
									</div>
								))}
							</div>
						</Reveal>
					</div>
				</div>
			</Section>

			{/* Other solutions */}
			<Section muted className="pt-0">
				<h2 className="text-xl font-semibold tracking-tight">
					Explore other solutions
				</h2>
				<div className="mt-6 grid gap-6 sm:grid-cols-3">
					{others.map((s) => {
						const OtherIcon = s.icon;
						return (
							<Link
								key={s.slug}
								href={`/solutions/${s.slug}`}
								className="group flex flex-col rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
							>
								<div className="flex items-center justify-between">
									<div className="flex size-11 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10">
										<OtherIcon className="size-5" />
									</div>
									<ArrowUpRight className="size-5 text-muted-foreground/40 transition-colors group-hover:text-brand" />
								</div>
								<h3 className="mt-4 font-semibold">{s.title}</h3>
								<p className="mt-1.5 text-sm text-muted-foreground">
									{s.summary}
								</p>
							</Link>
						);
					})}
				</div>
			</Section>

			<Cta title={`Ready for your ${solution.title.toLowerCase()}?`} />
		</>
	);
}
