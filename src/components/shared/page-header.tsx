import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
	eyebrow?: string;
	title: React.ReactNode;
	description?: React.ReactNode;
	children?: React.ReactNode;
	className?: string;
};

/**
 * Consistent hero header for inner pages, with the subtle grid + brand glow.
 */
export function PageHeader({
	eyebrow,
	title,
	description,
	children,
	className,
}: PageHeaderProps) {
	return (
		<section className={cn("relative overflow-hidden", className)}>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-[0.5]"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
			/>
			<div className="mx-auto w-full max-w-screen-xl px-6 pb-8 pt-16 sm:pt-20 lg:px-8">
				<div className="mx-auto max-w-3xl text-center">
					{eyebrow ? (
						<Reveal>
							<span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-accent px-3.5 py-1.5 text-sm font-medium text-brand">
								<span className="size-1.5 rounded-full bg-brand" />
								{eyebrow}
							</span>
						</Reveal>
					) : null}
					<Reveal delay={0.05}>
						<h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
							{title}
						</h1>
					</Reveal>
					{description ? (
						<Reveal delay={0.1}>
							<p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
								{description}
							</p>
						</Reveal>
					) : null}
					{children ? (
						<Reveal delay={0.15}>
							<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
								{children}
							</div>
						</Reveal>
					) : null}
				</div>
			</div>
		</section>
	);
}
