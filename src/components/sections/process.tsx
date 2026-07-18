import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { processSteps } from "@/config/content";

export function Process() {
	return (
		<Section id="process" dark className="relative overflow-hidden">
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 -z-0 bg-dots opacity-[0.15]"
			/>
			<div className="relative">
				<SectionHeading
					dark
					eyebrow="How we work"
					title="A clear, collaborative process"
					description="No black boxes. You know exactly what's happening at every stage, from first call to launch and beyond."
				/>

				<div className="mt-16 grid gap-8 md:grid-cols-4">
					{processSteps.map((step, i) => (
						<Reveal key={step.step} delay={i * 0.08}>
							<div className="relative">
								<div className="flex items-center gap-4">
									<span className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-lg font-bold text-white ring-1 ring-white/15">
										{step.step}
									</span>
									{i < processSteps.length - 1 ? (
										<span className="hidden h-px flex-1 bg-gradient-to-r from-white/25 to-transparent md:block" />
									) : null}
								</div>
								<h3 className="mt-5 text-lg font-semibold text-white">
									{step.title}
								</h3>
								<p className="mt-2 text-sm leading-relaxed text-white/65">
									{step.description}
								</p>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</Section>
	);
}
