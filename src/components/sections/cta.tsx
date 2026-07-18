import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/config/site";

export function Cta({
	title = "Let's build something that grows your business",
	description = "Book a free consultation and we'll map out exactly how the right software can save you time and win you customers.",
}: {
	title?: string;
	description?: string;
}) {
	return (
		<section className="px-6 py-20 sm:py-24 lg:px-8">
			<Reveal className="relative mx-auto max-w-screen-xl overflow-hidden rounded-3xl bg-brand-navy px-6 py-16 text-center sm:px-16 sm:py-20">
				<div
					aria-hidden
					className="pointer-events-none absolute inset-0 bg-dots opacity-[0.15]"
				/>
				<div
					aria-hidden
					className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/30 blur-3xl"
				/>
				<div className="relative mx-auto max-w-2xl">
					<h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
						{title}
					</h2>
					<p className="mx-auto mt-4 max-w-xl text-pretty text-white/70">
						{description}
					</p>
					<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
						<Button asChild size="lg" className="w-full sm:w-auto">
							<Link href="/contact">
								Get a Free Quote
								<ArrowRight className="ml-2 size-4" />
							</Link>
						</Button>
						<Button
							asChild
							size="lg"
							variant="outline"
							className="w-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto"
						>
							<Link href={siteConfig.contact.whatsappHref} target="_blank">
								<MessageCircle className="mr-2 size-4" />
								Chat on WhatsApp
							</Link>
						</Button>
					</div>
				</div>
			</Reveal>
		</section>
	);
}
