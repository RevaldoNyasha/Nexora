import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { industries } from "@/config/content";

export function Industries() {
	return (
		<Section id="industries">
			<SectionHeading
				eyebrow="Industries"
				title="Solutions shaped for your sector"
				description="We adapt to the way your industry works — no forcing your business into someone else's template."
			/>

			<div className="mt-12 flex flex-wrap justify-center gap-3">
				{industries.map((industry, i) => (
					<Reveal key={industry} delay={(i % 6) * 0.04}>
						<span className="inline-flex items-center rounded-full border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-brand/30 hover:text-brand">
							{industry}
						</span>
					</Reveal>
				))}
			</div>
		</Section>
	);
}
