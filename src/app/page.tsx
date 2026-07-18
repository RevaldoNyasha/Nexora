import { Hero } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Industries } from "@/components/sections/industries";
import { FeaturedSolutions } from "@/components/sections/featured-solutions";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Technologies } from "@/components/sections/technologies";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export default function Home() {
	return (
		<>
			<Hero />
			<ServicesSection />
			<WhyChooseUs />
			<Industries />
			<FeaturedSolutions />
			<Process />
			<Testimonials />
			<Technologies />
			<Faq />
			<Cta />
		</>
	);
}
