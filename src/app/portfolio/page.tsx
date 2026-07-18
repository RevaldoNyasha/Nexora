import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
	title: "Portfolio",
	description:
		"Sample showcase projects from Nexora Digital — POS and inventory platforms, e-commerce stores, WhatsApp chatbots, management systems, and automation.",
};

export default function PortfolioPage() {
	return (
		<>
			<PageHeader
				eyebrow="Portfolio"
				title="Work that solves real business problems"
				description="A look at the kinds of solutions we build. These are sample showcases that illustrate our approach — real client case studies will replace them as projects go live."
			>
				<Button asChild size="lg">
					<Link href="/contact">
						Start your project
						<ArrowRight className="ml-2 size-4" />
					</Link>
				</Button>
			</PageHeader>

			<Section className="pt-10">
				<PortfolioGrid />
			</Section>

			<Cta />
		</>
	);
}
