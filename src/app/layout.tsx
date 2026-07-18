import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
	metadataBase: new URL(siteConfig.url),
	title: {
		default: `${siteConfig.name} — Custom Software, Websites & AI for SMEs`,
		template: `%s — ${siteConfig.name}`,
	},
	description: siteConfig.description,
	keywords: [
		"software development",
		"business websites",
		"e-commerce",
		"CRM",
		"POS system",
		"WhatsApp chatbot",
		"AI assistant",
		"business automation",
		"custom software",
		"SME software",
	],
	openGraph: {
		type: "website",
		title: `${siteConfig.name} — Reliable digital solutions for SMEs`,
		description: siteConfig.description,
		url: siteConfig.url,
		siteName: siteConfig.name,
	},
	twitter: {
		card: "summary_large_image",
		title: siteConfig.name,
		description: siteConfig.description,
	},
};

const fontSans = FontSans({
	subsets: ["latin"],
	variable: "--font-sans",
});

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={cn(
					"min-h-screen bg-background font-sans antialiased",
					fontSans.variable,
				)}
			>
				<ThemeProvider attribute="class" defaultTheme="light">
					<TooltipProvider>
						<div className="flex min-h-screen flex-col">
							<Navbar />
							<main className="flex-1">{children}</main>
							<Footer />
						</div>
					</TooltipProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
