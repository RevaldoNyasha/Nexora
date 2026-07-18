import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { technologies } from "@/config/content";

export function Technologies() {
	const row = [...technologies, ...technologies];
	return (
		<Section id="technologies" muted className="overflow-hidden">
			<SectionHeading
				eyebrow="Our stack"
				title="Built on technology the best teams trust"
				description="We use modern, battle-tested tools so your solution is fast, secure, and easy to maintain for years."
			/>

			<div
				className="group relative mt-14 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
			>
				<div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
					{row.map((tech, i) => (
						<span
							key={`${tech}-${i}`}
							className="inline-flex items-center whitespace-nowrap rounded-xl border bg-card px-6 py-3 text-sm font-medium text-foreground shadow-sm"
						>
							{tech}
						</span>
					))}
				</div>
			</div>
		</Section>
	);
}
