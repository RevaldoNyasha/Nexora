import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function Logo({
	className,
	dark,
}: {
	className?: string;
	dark?: boolean;
}) {
	return (
		<Link
			href="/"
			className={cn("group flex items-center gap-2.5", className)}
			aria-label={`${siteConfig.name} home`}
		>
			<span className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-deep text-white shadow-sm ring-1 ring-brand/20 transition-transform duration-300 group-hover:scale-105">
				<svg
					viewBox="0 0 24 24"
					className="size-5"
					fill="none"
					aria-hidden="true"
				>
					<path
						d="M6 18V6l12 12V6"
						stroke="currentColor"
						strokeWidth="2.2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</span>
			<span
				className={cn(
					"text-lg font-semibold tracking-tight",
					dark ? "text-white" : "text-foreground",
				)}
			>
				Nexora
				<span className={dark ? "text-white/50" : "text-muted-foreground"}>
					{" "}
					Digital
				</span>
			</span>
		</Link>
	);
}
