import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/config/site";
import { AppPreview } from "./app-preview";

const stats = [
	{ value: "13+", label: "Solutions offered" },
	{ value: "24/7", label: "Automation & AI" },
	{ value: "100%", label: "Custom-built" },
];

export function Hero() {
	return (
		<section className="relative overflow-hidden">
			{/* Background */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-[0.6]"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
			/>

			<div className="mx-auto w-full max-w-screen-xl px-6 pb-16 pt-16 sm:pt-24 lg:px-8 lg:pb-24">
				<div className="mx-auto max-w-3xl text-center">
					<Reveal>
						<Link
							href="/services"
							className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-accent px-3.5 py-1.5 text-sm font-medium text-brand transition-colors hover:bg-accent/70"
						>
							<Sparkles className="size-3.5" />
							Websites · Business Systems · AI & Automation
							<ArrowRight className="size-3.5" />
						</Link>
					</Reveal>

					<Reveal delay={0.05}>
						<h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
							Digital solutions that{" "}
							<span className="brand-gradient-text">grow with your business</span>
						</h1>
					</Reveal>

					<Reveal delay={0.1}>
						<p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
							We&apos;re a software company that builds modern, reliable, and
							customised digital solutions for small and medium businesses — from
							websites and business systems to WhatsApp automation and AI.
						</p>
					</Reveal>

					<Reveal delay={0.15}>
						<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
							<Button asChild size="lg" className="w-full shadow-sm sm:w-auto">
								<Link href="/contact">
									Get a Free Quote
									<ArrowRight className="ml-2 size-4" />
								</Link>
							</Button>
							<Button
								asChild
								size="lg"
								variant="outline"
								className="w-full sm:w-auto"
							>
								<Link href={siteConfig.contact.whatsappHref} target="_blank">
									<MessageCircle className="mr-2 size-4" />
									Chat on WhatsApp
								</Link>
							</Button>
						</div>
					</Reveal>

					<Reveal delay={0.2}>
						<dl className="mx-auto mt-14 grid max-w-lg grid-cols-3 gap-6">
							{stats.map((s) => (
								<div key={s.label} className="text-center">
									<dt className="text-3xl font-bold tracking-tight text-foreground">
										{s.value}
									</dt>
									<dd className="mt-1 text-sm text-muted-foreground">
										{s.label}
									</dd>
								</div>
							))}
						</dl>
					</Reveal>
				</div>

				<Reveal delay={0.25} className="mt-16">
					<AppPreview />
				</Reveal>
			</div>
		</section>
	);
}
