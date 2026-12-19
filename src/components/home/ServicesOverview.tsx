import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { services } from "@/data/services";

export const ServicesOverview = React.memo(() => {
  const { ref, isInView } = useInViewOnce<HTMLElement>({ rootMargin: "-50px" });

  return (
    <section ref={ref} className="section-padding bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-10 sm:mb-16 px-2 transition-all duration-500 ease-out motion-reduce:transition-none ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] font-medium">
            Our Services
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mt-2 sm:mt-3 mb-4 sm:mb-6">
            Comprehensive Recovery
            <br />
            <span className="gradient-text">Programmes & Care</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-md">
            As a leading{" "}
            <Link to="/services/rehabilitation" className="text-primary font-medium hover:underline">
              premium rehab centre in Kolkata
            </Link>
            , we offer a complete spectrum of recovery services—from alcohol rehabilitation and{" "}
            <Link to="/services" className="text-primary font-medium hover:underline">
              Nesha &amp; Nasha Mukti Kendra care
            </Link>{" "}
            to medically supervised detoxification and 24/7 psychiatric support.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                style={{ transitionDelay: `${index * 100}ms` }}
                className={`service-card group cursor-pointer lg:col-span-2 transition-all duration-500 ease-out motion-reduce:transition-none ${
                  index === 3 ? "lg:col-start-2" : ""
                } ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              >
                <Link to={`/services/${service.id}`} className="premium-card h-full flex flex-col block">
                  {/* Image */}
                  <div className="service-card-image aspect-[16/10]">
                    <img
                      src={service.image}
                      alt={`${service.title} - Best Rehabilitation Centre in Kolkata`}
                      width="600"
                      height="375"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6 flex flex-col flex-1">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl text-foreground mb-2 sm:mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed flex-1 line-clamp-3">
                      {service.description}
                    </p>
                    <div
                      className="inline-flex items-center gap-2 text-primary text-xs sm:text-sm font-medium mt-3 sm:mt-4 group-hover:gap-3 transition-all duration-300"
                    >
                      Learn More
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 transition-all duration-500 delay-300 ease-out motion-reduce:transition-none ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium transition-all duration-300 hover:shadow-glow hover:scale-105"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
});

export default ServicesOverview;
