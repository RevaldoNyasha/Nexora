import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { solutions } from "@/config/solutions";

export function FeaturedSolutions() {
	const featured = solutions.slice(0, 6);
	return (
		<Section id="solutions" muted>
			<SectionHeading
				eyebrow="Ready-to-tailor systems"
				title="Business systems, ready to make your own"
				description="Proven platforms we customise to your operation — so you get a head start without a generic, off-the-shelf feel."
			/>

			<div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{featured.map((solution, i) => {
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
								<h3 className="mt-5 text-lg font-semibold text-foreground">
									{solution.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
									{solution.summary}
								</p>
								<span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
									{solution.outcome}
								</span>
							</Link>
						</Reveal>
					);
				})}
			</div>

			<div className="mt-10 flex justify-center">
				<Button asChild variant="outline" size="lg">
					<Link href="/solutions">
						Explore all solutions
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
			</div>
		</Section>
	);
}
