import {
	BarChart3,
	Boxes,
	LayoutDashboard,
	MessageCircle,
	Settings,
	TrendingUp,
	Users,
} from "lucide-react";

const bars = [42, 66, 51, 78, 60, 88, 72];

/**
 * A stylised, abstract product dashboard used as the hero visual.
 * Pure CSS/markup — no external imagery — so it stays fast and on-brand.
 */
export function AppPreview() {
	return (
		<div className="relative mx-auto max-w-5xl">
			<div
				aria-hidden
				className="pointer-events-none absolute -inset-x-8 -bottom-8 top-8 -z-10 rounded-[2rem] bg-gradient-to-b from-brand/10 to-transparent blur-2xl"
			/>
			<div className="overflow-hidden rounded-2xl border bg-card shadow-2xl shadow-brand/5 ring-1 ring-black/5">
				{/* Window bar */}
				<div className="flex items-center gap-2 border-b bg-secondary/50 px-4 py-3">
					<span className="size-3 rounded-full bg-red-400/70" />
					<span className="size-3 rounded-full bg-yellow-400/70" />
					<span className="size-3 rounded-full bg-green-400/70" />
					<div className="ml-4 hidden h-6 flex-1 items-center rounded-md border bg-background px-3 text-xs text-muted-foreground sm:flex">
						app.nexora.digital/dashboard
					</div>
				</div>

				<div className="grid grid-cols-12">
					{/* Sidebar */}
					<div className="col-span-3 hidden flex-col gap-1 border-r bg-secondary/30 p-4 md:flex">
						{[
							{ icon: LayoutDashboard, label: "Dashboard", active: true },
							{ icon: Boxes, label: "Inventory" },
							{ icon: Users, label: "Customers" },
							{ icon: MessageCircle, label: "Messages" },
							{ icon: Settings, label: "Settings" },
						].map((item) => (
							<div
								key={item.label}
								className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${
									item.active
										? "bg-brand/10 font-medium text-brand"
										: "text-muted-foreground"
								}`}
							>
								<item.icon className="size-4" />
								{item.label}
							</div>
						))}
					</div>

					{/* Main */}
					<div className="col-span-12 p-5 md:col-span-9">
						<div className="mb-5 flex items-center justify-between">
							<div>
								<div className="h-2.5 w-28 rounded-full bg-foreground/80" />
								<div className="mt-2 h-2 w-40 rounded-full bg-muted-foreground/30" />
							</div>
							<div className="h-8 w-24 rounded-lg bg-brand/90" />
						</div>

						{/* Stat cards */}
						<div className="grid grid-cols-3 gap-3">
							{[
								{ icon: TrendingUp, k: "Revenue", v: "$48.2k" },
								{ icon: Users, k: "Customers", v: "1,204" },
								{ icon: Boxes, k: "Orders", v: "356" },
							].map((c) => (
								<div key={c.k} className="rounded-xl border bg-background p-3">
									<c.icon className="size-4 text-brand" />
									<div className="mt-2 text-lg font-semibold text-foreground">
										{c.v}
									</div>
									<div className="text-xs text-muted-foreground">{c.k}</div>
								</div>
							))}
						</div>

						{/* Chart */}
						<div className="mt-3 rounded-xl border bg-background p-4">
							<div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
								<BarChart3 className="size-4 text-brand" />
								Weekly performance
							</div>
							<div className="flex h-28 items-end gap-2">
								{bars.map((h, i) => (
									<div
										key={i}
										style={{ height: `${h}%` }}
										className="flex-1 rounded-t-md bg-gradient-to-t from-brand/30 to-brand"
									/>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
