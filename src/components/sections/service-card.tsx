import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Service } from "@/config/services";

export function ServiceCard({
	service,
	href,
	showFeatures = true,
	className,
}: {
	service: Service;
	href?: string;
	showFeatures?: boolean;
	className?: string;
}) {
	const Icon = service.icon;
	const link = href ?? `/services#${service.slug}`;
	return (
		<div
			className={cn(
				"group relative flex flex-col rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5",
				className,
			)}
		>
			<div className="flex size-12 items-center justify-center rounded-xl bg-accent text-brand ring-1 ring-brand/10 transition-colors group-hover:bg-brand group-hover:text-white">
				<Icon className="size-6" />
			</div>

			<h3 className="mt-5 text-lg font-semibold text-foreground">
				{service.title}
			</h3>
			<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
				{service.description}
			</p>

			{showFeatures ? (
				<ul className="mt-4 space-y-2">
					{service.features.slice(0, 3).map((f) => (
						<li
							key={f}
							className="flex items-center gap-2 text-sm text-muted-foreground"
						>
							<Check className="size-4 shrink-0 text-brand" />
							{f}
						</li>
					))}
				</ul>
			) : null}

			<Link
				href={link}
				className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand"
			>
				Learn more
				<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
			</Link>
		</div>
	);
}
