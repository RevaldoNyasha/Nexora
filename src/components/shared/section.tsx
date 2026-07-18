import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
	/** Adds the very-light-gray secondary background. */
	muted?: boolean;
	/** Renders on a deep navy background for high-contrast sections. */
	dark?: boolean;
	containerClassName?: string;
};

/**
 * Consistent vertical rhythm + centered container for every page section.
 */
export function Section({
	muted,
	dark,
	className,
	containerClassName,
	children,
	...props
}: SectionProps) {
	return (
		<section
			className={cn(
				"py-20 sm:py-24 lg:py-28",
				muted && "bg-secondary/60",
				dark && "bg-brand-navy text-white",
				className,
			)}
			{...props}
		>
			<div
				className={cn(
					"mx-auto w-full max-w-screen-xl px-6 lg:px-8",
					containerClassName,
				)}
			>
				{children}
			</div>
		</section>
	);
}
