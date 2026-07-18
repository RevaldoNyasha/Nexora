import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/config/services";
import { ServiceCard } from "./service-card";

export function ServicesSection() {
	return (
		<Section id="services">
			<SectionHeading
				eyebrow="What we do"
				title="Everything you need to run and grow, built to order"
				description="One partner for your website, your business systems, and the automation that ties them together."
			/>

			<div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{services.map((service, i) => (
					<Reveal key={service.slug} delay={(i % 4) * 0.05}>
						<ServiceCard service={service} showFeatures={false} className="h-full" />
					</Reveal>
				))}
			</div>

			<div className="mt-10 flex justify-center">
				<Button asChild variant="outline" size="lg">
					<Link href="/services">
						View all services
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
			</div>
		</Section>
	);
}
