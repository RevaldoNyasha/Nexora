import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { whyChooseUs } from "@/config/content";

export function WhyChooseUs() {
	return (
		<Section id="why-us" muted>
			<SectionHeading
				eyebrow="Why Nexora"
				title="A partner businesses trust to get it right"
				description="We care about the outcome, not just the code. Every solution is reliable, maintainable, and built to make your business better."
			/>

			<div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{whyChooseUs.map((reason, i) => {
					const Icon = reason.icon;
					return (
						<Reveal key={reason.title} delay={(i % 3) * 0.05}>
							<div className="flex h-full gap-4 rounded-2xl border bg-card p-6 transition-shadow duration-300 hover:shadow-lg">
								<div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10">
									<Icon className="size-5" />
								</div>
								<div>
									<h3 className="font-semibold text-foreground">
										{reason.title}
									</h3>
									<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
										{reason.description}
									</p>
								</div>
							</div>
						</Reveal>
					);
				})}
			</div>
		</Section>
	);
}
