import { useEffect } from "react";
import { PageLayout } from "@/components/layout";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/data/services";
import heroImage from "@/assets/hero-services.jpg";
import heroWebp from "@/assets/hero-services.webp";

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageLayout
      seoProps={{
        title: "Best De-Addiction & Rehabilitation Services in Kolkata",
        description:
          "Comprehensive recovery services at ASCEND Kolkata: premium in-house rehabilitation, alcohol & drug de-addiction, Nesha Mukti Kendra care, psychiatric OPD, and daycare in kolkata.",
        keywords:
          "best de-addiction centre in kolkata, nesha mukti kendra in kolkata, nasha mukti kendra in kolkata, premium rehab centre in kolkata, rehab center in kolkata, best rehab in kolkata",
        canonical: "https://ascendindia.org.in/services",
        ogImage: heroImage,
        ogImageAlt: "ASCEND Rehabilitation & De-Addiction Services in Kolkata",
        ogImageWidth: 1920,
        ogImageHeight: 945,
        ogType: "website",
      }}
    >
      {/* Hero Section */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <picture className="w-full h-full block">
            <source srcSet={heroWebp} type="image/webp" />
            <img
              src={heroImage}
              alt="ASCEND Rehabilitation Services Kolkata"
              width="1920"
              height="1080"
              className="w-full h-full object-cover"
              // @ts-expect-error: fetchpriority is not in React 18 types yet
              fetchpriority="high"
              loading="eager"
              decoding="async"
            />
          </picture>
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 sm:pt-40">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 motion-reduce:animate-none">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-4 sm:mb-6">
              Our Services
            </h1>
            <p className="text-primary-foreground/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-2">
              Providing expert{" "}
              <Link to="/services/rehabilitation" className="underline underline-offset-4 hover:text-primary-foreground">
                alcohol &amp; drug de-addiction treatment in Kolkata
              </Link>{" "}
              alongside medically supervised rehabilitation programmes designed for lasting recovery.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 sm:gap-10">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  style={{ animationDelay: `${index * 80}ms` }}
                  className={`lg:col-span-2 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both motion-reduce:animate-none ${
                    index === 3 ? "lg:col-start-2" : ""
                  }`}
                >
                  <Link
                    to={`/services/${service.id}`}
                    className="group relative bg-secondary/30 rounded-3xl p-8 border border-secondary/50 hover:bg-secondary/50 transition-all duration-300 flex flex-col h-full block cursor-pointer"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="font-display text-2xl text-foreground mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground text-base leading-relaxed mb-8 flex-grow line-clamp-3">
                      {service.description}
                    </p>
                    <div
                      className="inline-flex items-center text-primary font-medium group/link"
                    >
                      Explore Service
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-primary-foreground mb-4 sm:mb-6">
            Ready to Begin Your Recovery Journey?
          </h2>
          <p className="text-primary-foreground/80 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Our team is here to help you take the first step. Contact us for a
            confidential consultation.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:shadow-elevated hover:scale-105 w-full sm:w-auto max-w-xs mx-auto sm:max-w-none"
          >
            Contact Us Today
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default Services;
