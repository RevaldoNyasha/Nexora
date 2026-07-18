import { Quote } from "lucide-react";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { testimonials } from "@/config/content";

export function Testimonials() {
	return (
		<Section id="testimonials">
			<SectionHeading
				eyebrow="What clients say"
				title="Businesses that trusted us with their tools"
				description="Real outcomes, in the words of the teams we build for."
			/>

			<div className="mt-14 grid gap-6 md:grid-cols-2">
				{testimonials.map((t, i) => (
					<Reveal key={t.name} delay={(i % 2) * 0.06}>
						<figure className="flex h-full flex-col rounded-2xl border bg-card p-7 shadow-sm">
							<Quote className="size-8 text-brand/25" />
							<blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground">
								“{t.quote}”
							</blockquote>
							<figcaption className="mt-6 flex items-center gap-3">
								<span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-deep text-sm font-semibold text-white">
									{t.initials}
								</span>
								<div>
									<div className="text-sm font-semibold text-foreground">
										{t.name}
									</div>
									<div className="text-sm text-muted-foreground">{t.role}</div>
								</div>
							</figcaption>
						</figure>
					</Reveal>
				))}
			</div>

			<p className="mt-8 text-center text-xs text-muted-foreground">
				Sample testimonials shown for illustration and will be replaced with
				real client stories.
			</p>
		</Section>
	);
}
