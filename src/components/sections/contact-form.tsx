"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { services } from "@/config/services";

export function ContactForm() {
	const [submitted, setSubmitted] = useState(false);

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const form = e.currentTarget;
		const data = new FormData(form);
		const name = String(data.get("name") ?? "");
		const email = String(data.get("email") ?? "");
		const company = String(data.get("company") ?? "");
		const service = String(data.get("service") ?? "");
		const message = String(data.get("message") ?? "");

		const subject = `New enquiry from ${name || "website"}${
			service ? ` — ${service}` : ""
		}`;
		const body = [
			`Name: ${name}`,
			`Email: ${email}`,
			company ? `Company: ${company}` : null,
			service ? `Service: ${service}` : null,
			"",
			message,
		]
			.filter(Boolean)
			.join("\n");

		// No backend yet — compose an email to the business inbox.
		window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
			subject,
		)}&body=${encodeURIComponent(body)}`;
		setSubmitted(true);
	}

	if (submitted) {
		return (
			<div className="flex h-full flex-col items-center justify-center rounded-2xl border bg-card p-10 text-center">
				<div className="flex size-14 items-center justify-center rounded-full bg-accent text-brand">
					<CheckCircle2 className="size-7" />
				</div>
				<h3 className="mt-5 text-xl font-semibold">Thank you!</h3>
				<p className="mt-2 max-w-sm text-sm text-muted-foreground">
					Your email client should have opened with your message ready to send.
					If it didn&apos;t, email us directly at{" "}
					<a
						href={`mailto:${siteConfig.contact.email}`}
						className="font-medium text-brand"
					>
						{siteConfig.contact.email}
					</a>
					.
				</p>
				<Button
					variant="outline"
					className="mt-6"
					onClick={() => setSubmitted(false)}
				>
					Send another message
				</Button>
			</div>
		);
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8"
		>
			<div className="grid gap-5 sm:grid-cols-2">
				<div className="space-y-2">
					<Label htmlFor="name">Name *</Label>
					<Input id="name" name="name" required placeholder="Jane Doe" />
				</div>
				<div className="space-y-2">
					<Label htmlFor="email">Email *</Label>
					<Input
						id="email"
						name="email"
						type="email"
						required
						placeholder="jane@company.com"
					/>
				</div>
				<div className="space-y-2">
					<Label htmlFor="company">Company</Label>
					<Input id="company" name="company" placeholder="Company name" />
				</div>
				<div className="space-y-2">
					<Label htmlFor="service">Service of interest</Label>
					<select
						id="service"
						name="service"
						defaultValue=""
						className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
					>
						<option value="" disabled>
							Select a service
						</option>
						{services.map((s) => (
							<option key={s.slug} value={s.title}>
								{s.title}
							</option>
						))}
						<option value="Other">Other / Not sure yet</option>
					</select>
				</div>
			</div>

			<div className="mt-5 space-y-2">
				<Label htmlFor="message">How can we help? *</Label>
				<Textarea
					id="message"
					name="message"
					required
					placeholder="Tell us a little about your project or challenge…"
				/>
			</div>

			<Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
				Send message
				<Send className="ml-2 size-4" />
			</Button>
			<p className="mt-3 text-xs text-muted-foreground">
				We&apos;ll get back to you within one business day.
			</p>
		</form>
	);
}
