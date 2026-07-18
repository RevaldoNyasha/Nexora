import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Cta } from "@/components/sections/cta";
import { solutions } from "@/config/solutions";

export const metadata: Metadata = {
	title: "Solutions",
	description:
		"Ready-to-tailor business systems from Nexora Digital: CRM, inventory, POS, school, hospital, property, fleet management, customer portals, WhatsApp, and automation.",
};

export default function SolutionsPage() {
	return (
		<>
			<PageHeader
				eyebrow="Solutions"
				title="Business systems, ready to make your own"
				description="Proven platforms we tailor to your operation — so you get a reliable head start without the generic, off-the-shelf feel."
			>
				<Button asChild size="lg">
					<Link href="/contact">
						Discuss your project
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
			</PageHeader>

			<Section className="pt-10">
				<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{solutions.map((solution, i) => {
						const Icon = solution.icon;
						return (
							<Reveal key={solution.slug} delay={(i % 3) * 0.05}>
								<Link
									href={`/solutions/${solution.slug}`}
									className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5"
								>
									<ArrowUpRight className="absolute right-5 top-5 size-5 text-muted-foreground/40 transition-colors group-hover:text-brand" />
									<div className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10 transition-colors group-hover:bg-brand group-hover:text-white">
										<Icon className="size-6" />
									</div>
									<h2 className="mt-5 text-lg font-semibold text-foreground">
										{solution.title}
									</h2>
									<p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
										{solution.summary}
									</p>
									<span className="mt-4 text-sm font-medium text-brand">
										{solution.outcome}
									</span>
								</Link>
							</Reveal>
						);
					})}
				</div>
			</Section>

			<Cta />
		</>
	);
}
