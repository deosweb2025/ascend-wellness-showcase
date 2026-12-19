import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import aboutImage from "@/assets/about-preview.webp";

export const AboutPreview = React.memo(() => {
  const { ref, isInView } = useInViewOnce<HTMLElement>({ rootMargin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-700 ease-out motion-reduce:transition-none ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={aboutImage}
                alt="ASCEND - Premium Rehabilitation Centre & Nasha Mukti Kendra in Kolkata"
                width="800"
                height="600"
                className="w-full h-auto object-cover aspect-[4/3]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-sage/30 rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-700 delay-200 ease-out motion-reduce:transition-none ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <span className="text-primary text-sm uppercase tracking-[0.2em] font-medium">
              <Link to="/about" className="hover:underline">
                About ASCEND
              </Link>
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mt-3 mb-6">
              Redefining the Approach
              <br />
              <span className="gradient-text">to Recovery</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              ASCEND is trusted as the{" "}
              <Link to="/services/rehabilitation" className="text-primary font-medium hover:underline">
                best de-addiction centre in Kolkata
              </Link>
              , offering a premium rehab centre experience in Kolkata. We provide
              full-scale recovery from alcohol, substance abuse, and behavioural disorders.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              As an accessible and licensed rehab center in Kolkata, West Bengal, our
              team of MD psychiatrists, clinical psychologists, and peer motivators deliver
              personalized care using the globally proven 12-Step recovery model.
            </p>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
            >
              Learn Our Story
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});

export default AboutPreview;
