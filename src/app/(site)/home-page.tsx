import { FindStay } from "@/components/home/find-stay";
import { HomeHero } from "@/components/home/hero";
import {
  AreasSection,
  EnquirySection,
  FaqSection,
  FeaturedSection,
  IntroSection,
  ServicesSection,
  TestimonialsSection,
  WhySection,
} from "@/components/home/sections";
import { Container } from "@/components/site/container";
import { getAreas, getFilterCapabilities, getProperties, getPropertyTypes } from "@/lib/content/queries";

export function HomePage() {
  const areas = getAreas().map((area) => ({ name: area.name, slug: area.slug }));
  const types = getPropertyTypes().map((type) => ({ name: type.name, slug: type.slug }));
  const capabilities = getFilterCapabilities();
  const total = getProperties().length;

  return (
    <div className="pt-20 md:pt-[120px]">
      <HomeHero />

      <div className="relative z-20 -mt-14 md:-mt-20">
        <Container>
          <FindStay areas={areas} types={types} total={total} capabilities={capabilities} />
        </Container>
      </div>

      <IntroSection />
      <FeaturedSection />
      <AreasSection />
      <WhySection />
      <ServicesSection />
      <FaqSection />
      <TestimonialsSection />
      <EnquirySection />
    </div>
  );
}
