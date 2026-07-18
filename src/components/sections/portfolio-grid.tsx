"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { categories, projects } from "@/config/portfolio";

export function PortfolioGrid() {
	const [active, setActive] = useState("All");
	const filtered =
		active === "All"
			? projects
			: projects.filter((p) => p.category === active);

	return (
		<div>
			{/* Filter tabs */}
			<div className="flex flex-wrap justify-center gap-2">
				{categories.map((cat) => (
					<button
						key={cat}
						type="button"
						onClick={() => setActive(cat)}
						className={cn(
							"rounded-full border px-4 py-2 text-sm font-medium transition-colors",
							active === cat
								? "border-brand bg-brand text-white"
								: "border-border bg-card text-muted-foreground hover:border-brand/30 hover:text-foreground",
						)}
					>
						{cat}
					</button>
				))}
			</div>

			{/* Grid */}
			<div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				<AnimatePresence mode="popLayout">
					{filtered.map((project) => {
						const Icon = project.icon;
						return (
							<motion.article
								key={project.slug}
								layout
								initial={{ opacity: 0, scale: 0.96 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.96 }}
								transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
								className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl"
							>
								{/* Cover */}
								<div className="relative flex h-40 items-center justify-center overflow-hidden border-b bg-gradient-to-br from-brand/10 via-accent to-secondary">
									<div
										aria-hidden
										className="absolute inset-0 bg-grid opacity-40"
									/>
									<div className="relative flex size-16 items-center justify-center rounded-2xl bg-card text-brand shadow-md ring-1 ring-brand/10 transition-transform duration-300 group-hover:scale-105">
										<Icon className="size-8" />
									</div>
									<span className="absolute left-4 top-4 rounded-full border bg-card/90 px-2.5 py-1 text-xs font-medium text-brand backdrop-blur">
										{project.category}
									</span>
								</div>

								<div className="flex flex-1 flex-col p-6">
									<h3 className="text-lg font-semibold text-foreground">
										{project.title}
									</h3>
									<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
										{project.summary}
									</p>

									<dl className="mt-4 space-y-2 text-sm">
										<div>
											<dt className="font-medium text-foreground">Problem</dt>
											<dd className="text-muted-foreground">{project.problem}</dd>
										</div>
										<div>
											<dt className="font-medium text-foreground">Solution</dt>
											<dd className="text-muted-foreground">
												{project.solution}
											</dd>
										</div>
										<div>
											<dt className="font-medium text-brand">Outcome</dt>
											<dd className="text-muted-foreground">{project.outcome}</dd>
										</div>
									</dl>

									<div className="mt-5 flex flex-wrap gap-1.5 border-t pt-4">
										{project.tech.map((t) => (
											<span
												key={t}
												className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-muted-foreground"
											>
												{t}
											</span>
										))}
									</div>
								</div>
							</motion.article>
						);
					})}
				</AnimatePresence>
			</div>

			{filtered.length === 0 ? (
				<p className="mt-10 text-center text-sm text-muted-foreground">
					No projects in this category yet.
				</p>
			) : null}

			<p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
				<ArrowRight className="size-4 text-brand" />
				Sample showcase projects — real client case studies coming soon.
			</p>
		</div>
	);
}
