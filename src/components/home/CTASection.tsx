import { ArrowRight } from "lucide-react";
import { AppointmentModal } from "@/components/AppointmentModal";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import parallaxImage from "@/assets/Recovery_Together.webp";

export const CTASection = () => {
  const { ref, isInView } = useInViewOnce<HTMLElement>({ rootMargin: "-100px" });
  const { ref: bgRef, isInView: shouldLoadBg } = useInViewOnce<HTMLDivElement>({
    rootMargin: "400px",
  });

  return (
    <section
      ref={ref}
      className="relative py-16 sm:py-24 md:py-32 lg:py-40 overflow-hidden bg-primary"
    >
      {/* Parallax Background (lazy-loaded near viewport) */}
      <div
        ref={bgRef}
        className="absolute inset-0 parallax-bg"
        style={shouldLoadBg ? { backgroundImage: `url(${parallaxImage})` } : undefined}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/85 to-primary/70" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`max-w-3xl mx-auto px-2 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2
            className={`font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-4 sm:mb-6 transition-all duration-500 delay-150 ease-out motion-reduce:transition-none ${
              isInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            Let Us Walk the Path of
            <br />
            Recovery Together
          </h2>
          <p
            className={`text-primary-foreground/90 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 transition-all duration-500 delay-300 ease-out motion-reduce:transition-none ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Take the first step towards a healthier, happier life. Our
            compassionate team is here to support you every step of the way.
          </p>
          <div
            className={`transition-all duration-500 delay-500 ease-out motion-reduce:transition-none ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <AppointmentModal>
              <button
                type="button"
                className="group inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-6 sm:px-10 py-4 sm:py-5 rounded-full font-medium text-base sm:text-lg transition-all duration-300 hover:shadow-elevated hover:scale-105 w-full sm:w-auto"
              >
                Book Your Session Today
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </AppointmentModal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
