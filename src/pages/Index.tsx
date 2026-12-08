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
        title: "ASCEND – Best Rehabilitation & De-Addiction Centre in Kolkata",
        description:
          "ASCEND is the best rehabilitation centre & premium rehab in Kolkata (Salt Lake, Sector 3). Licensed de-addiction centre, Nesha & Nasha Mukti Kendra, medical detox, and 24/7 care.",
        keywords:
          "best rehabilitation centre in kolkata, best rehab in kolkata, best de-addiction centre in kolkata, nesha mukti kendra in kolkata, nasha mukti kendra in kolkata, premium rehab centre in kolkata, premium rehabilitation centre in kolkata, rehab center in kolkata",
        canonical: "https://ascendindia.org.in/",
        ogImage: "https://ascendindia.org.in/hero-home.jpg",
        ogImageAlt: "ASCEND – Best Rehabilitation & De-Addiction Centre in Kolkata",
        ogImageWidth: 1920,
        ogImageHeight: 1080,
        ogImageType: "image/jpeg",
        ogType: "website",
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
