import React from "react";
import { Link } from "react-router-dom";
import { AppointmentModal } from "@/components/AppointmentModal";
import { ArrowRight } from "lucide-react";

export const HeroSection = React.memo(() => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image (Responsive WebP with JPEG fallback, immediate LCP) */}
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 768px)" srcSet="/hero-home-mobile.webp" type="image/webp" />
          <source srcSet="/hero-home.webp" type="image/webp" />
          <img
            src="/hero-home.jpg"
            alt="ASCEND - Best Rehabilitation Centre in Kolkata, Alcohol Rehab & Nasha Mukti Kendra"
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

      {/* Content — immediately visible on first paint for fast FCP/LCP */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32">
        <div className="max-w-4xl mx-auto px-2 sm:px-0">
          {/* Tagline */}
          <p className="text-primary-foreground/95 font-medium text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-4 sm:mb-6">
            <Link to="/about" title="Best Rehabilitation Centre in Kolkata">
              Best Rehabilitation Centre in Kolkata
            </Link>
          </p>

          {/* Main Headline */}
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-primary-foreground mb-4 sm:mb-6 leading-tight">
            Premium Rehabilitation
            <br />
            <span className="gradient-text-warm drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
              Centre in Kolkata
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-primary-foreground/90 text-base sm:text-lg md:text-xl lg:text-lg font-light max-w-2xl mx-auto mb-8 sm:mb-10 px-2">
            Recognized as the best rehabilitation and de-addiction centre in Kolkata.
            Government-licensed Nesha Mukti Kendra &amp; medical detoxification care tailored for every individual and family.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0">
            <AppointmentModal>
              <button
                type="button"
                className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:shadow-glow hover:scale-105 w-full sm:w-auto"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </AppointmentModal>
            <a
              href="https://drive.google.com/file/d/1LZY9FuW1uo8vVD5AM_VwQ7llnVC7fsNJ/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-primary-foreground/15 backdrop-blur-sm border border-primary-foreground/35 text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:bg-primary-foreground/25 w-full sm:w-auto"
            >
              Download Brochure
            </a>
          </div>
        </div>

        {/* Scroll indicator - hidden on mobile, CSS animated */}
        <div
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 hidden sm:block"
          aria-hidden="true"
        >
          <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2 animate-bounce">
            <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
});

export default HeroSection;
