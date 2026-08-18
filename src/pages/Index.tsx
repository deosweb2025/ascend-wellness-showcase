import { PageLayout } from "@/components/layout";
import {
  HeroSection,
  StatsSection,
  AboutPreview,
  ServicesOverview,
  WhyAscend,
  TestimonialsSection,
  CTASection,
} from "@/components/home";

const Index = () => {
  return (
    <PageLayout
      seoProps={{
        title: "Best Rehabilitation Centre in Kolkata | Nasha Mukti Kendra & Alcohol Rehab",
        description:
          "ASCEND is the best rehabilitation centre in Kolkata offering luxury rehab near Salt Lake, alcohol rehabilitation, nasha mukti kendra inpatient care, de-addiction, and detoxification center treatment.",
        keywords:
          "best rehabilitation centre in kolkata, rehab centre in kolkata, alcohol rehabilitation centre in kolkata, nasha mukti kendra in kolkata, luxury rehab centres near kolkata, rehabilitation centre near me, premium rehabilitation centre in kolkata, best de-addiction center in kolkata, premium rehab center in kolkata, detoxification center in kolkata",
        canonical: "https://ascendindia.org.in/",
      }}
    >
      <HeroSection />
      <StatsSection />
      <AboutPreview />
      <ServicesOverview />
      <WhyAscend />
      <TestimonialsSection />
      <CTASection />
    </PageLayout>
  );
};

export default Index;
