"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { mainNav, siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "./logo";

export function Navbar() {
	const pathname = usePathname();
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const isActive = (href: string) =>
		href === "/" ? pathname === "/" : pathname.startsWith(href);

	return (
		<header
			className={cn(
				"sticky top-0 z-50 w-full transition-all duration-300",
				scrolled
					? "border-b border-border bg-background/80 backdrop-blur-xl"
					: "border-b border-transparent bg-background/0",
			)}
		>
			<div className="mx-auto flex h-16 w-full max-w-screen-xl items-center justify-between px-6 lg:px-8">
				<Logo />

				<nav className="hidden items-center gap-1 md:flex">
					{mainNav.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className={cn(
								"relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
								isActive(item.href)
									? "text-foreground"
									: "text-muted-foreground hover:text-foreground",
							)}
						>
							{item.title}
							{isActive(item.href) ? (
								<span className="absolute inset-x-3 -bottom-px h-px bg-brand" />
							) : null}
						</Link>
					))}
				</nav>

				<div className="hidden items-center gap-3 md:flex">
					<Button asChild variant="ghost" size="sm">
						<Link href="/contact">Contact</Link>
					</Button>
					<Button asChild size="sm" className="shadow-sm">
						<Link href="/contact">Get a Free Quote</Link>
					</Button>
				</div>

				{/* Mobile */}
				<Sheet open={open} onOpenChange={setOpen}>
					<SheetTrigger asChild className="md:hidden">
						<Button variant="outline" size="icon" aria-label="Open menu">
							<Menu className="size-5" />
						</Button>
					</SheetTrigger>
					<SheetContent side="right" className="w-[86%] max-w-sm">
						<SheetTitle className="sr-only">Menu</SheetTitle>
						<div className="mb-8 mt-2">
							<Logo />
						</div>
						<nav className="flex flex-col gap-1">
							{mainNav.map((item) => (
								<SheetClose asChild key={item.href}>
									<Link
										href={item.href}
										className={cn(
											"rounded-lg px-3 py-3 text-base font-medium transition-colors",
											isActive(item.href)
												? "bg-accent text-brand"
												: "text-foreground hover:bg-secondary",
										)}
									>
										{item.title}
									</Link>
								</SheetClose>
							))}
						</nav>
						<div className="mt-8 flex flex-col gap-3">
							<SheetClose asChild>
								<Button asChild size="lg">
									<Link href="/contact">Get a Free Quote</Link>
								</Button>
							</SheetClose>
							<SheetClose asChild>
								<Button asChild variant="outline" size="lg">
									<Link href={siteConfig.contact.whatsappHref} target="_blank">
										Chat on WhatsApp
									</Link>
								</Button>
							</SheetClose>
						</div>
					</SheetContent>
				</Sheet>
			</div>
		</header>
	);
}
