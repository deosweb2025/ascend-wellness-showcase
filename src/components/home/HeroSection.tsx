import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { AppointmentModal } from "@/components/AppointmentModal";
import { ArrowRight } from "lucide-react";

export const HeroSection = React.memo(() => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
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
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto px-2 sm:px-0"
        >
          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-primary-foreground/90 font-medium text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-4 sm:mb-6"
          >
            <a href="https://ascendindiaseoblog.blogspot.com/2026/04/best-rehabilitation-centre-in-kolkata.html" target="_blank" rel="noopener noreferrer" title="Best Rehabilitation Centre in Kolkata">
              Best Rehabilitation Centre in Kolkata
            </a>
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.3, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.5,
              type: "spring",
              stiffness: 100,
              damping: 10,
            }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-primary-foreground mb-4 sm:mb-6 leading-tight"
          >
            Premium Rehab &
            <br />
            <span className="gradient-text-warm drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
              Detoxification Center
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-primary-foreground/80 text-base sm:text-lg md:text-xl lg:text-lg font-light max-w-2xl mx-auto mb-8 sm:mb-10 px-2"
          >
            Experience a new standard of recovery at the best premium rehabilitation centre in Salt Lake, Kolkata. 
             Healing with compassion, tailored for every individual & family.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0"
          >
            <AppointmentModal>
              <button
                className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:shadow-glow hover:scale-105 w-full sm:w-auto"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </AppointmentModal>
            <a
              href="https://drive.google.com/file/d/1QjeviTo6QmFMqBgE9gZYSbLfJhxaNrsD/view"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/30 text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:bg-primary-foreground/20 w-full sm:w-auto"
            >
              Download Brochure
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator - hidden on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});

export default HeroSection;
