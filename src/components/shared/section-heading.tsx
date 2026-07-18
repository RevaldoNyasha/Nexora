import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionHeadingProps = {
	eyebrow?: string;
	title: React.ReactNode;
	description?: React.ReactNode;
	align?: "left" | "center";
	className?: string;
	dark?: boolean;
};

export function SectionHeading({
	eyebrow,
	title,
	description,
	align = "center",
	className,
	dark,
}: SectionHeadingProps) {
	return (
		<Reveal
			className={cn(
				"flex flex-col gap-4",
				align === "center" && "mx-auto max-w-2xl text-center items-center",
				className,
			)}
		>
			{eyebrow ? (
				<span
					className={cn(
						"inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
						dark
							? "border-white/15 bg-white/5 text-white/80"
							: "border-brand/20 bg-accent text-brand",
					)}
				>
					<span className="size-1.5 rounded-full bg-brand" />
					{eyebrow}
				</span>
			) : null}
			<h2
				className={cn(
					"text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
					dark ? "text-white" : "text-foreground",
				)}
			>
				{title}
			</h2>
			{description ? (
				<p
					className={cn(
						"text-base leading-relaxed text-pretty sm:text-lg",
						dark ? "text-white/70" : "text-muted-foreground",
					)}
				>
					{description}
				</p>
			) : null}
		</Reveal>
	);
}
