import Link from "next/link";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/config/content";

export function Faq() {
	return (
		<Section id="faq">
			<div className="grid gap-12 lg:grid-cols-12">
				<div className="lg:col-span-4">
					<SectionHeading
						align="left"
						eyebrow="FAQ"
						title="Questions, answered"
						description="Everything you need to know before we start."
					/>
					<p className="mt-6 text-sm text-muted-foreground">
						Still curious?{" "}
						<Link href="/contact" className="font-medium text-brand">
							Talk to us
						</Link>{" "}
						— we&apos;re happy to help.
					</p>
				</div>

				<div className="lg:col-span-8">
					<Reveal>
						<Accordion type="single" collapsible className="w-full">
							{faqs.map((faq, i) => (
								<AccordionItem key={i} value={`item-${i}`}>
									<AccordionTrigger className="text-left text-base font-medium">
										{faq.question}
									</AccordionTrigger>
									<AccordionContent className="text-sm leading-relaxed text-muted-foreground">
										{faq.answer}
									</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</Reveal>
				</div>
			</div>
		</Section>
	);
}
