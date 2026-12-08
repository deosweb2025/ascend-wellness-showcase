import { m, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote, ExternalLink } from "lucide-react";

const testimonials = [
  {
    name: "Arunima Das",
    location: "Guwahati, Assam",
    quote:
      "ASCEND gave my son a second chance at life. Their compassionate care and structured programme helped him overcome his addiction. We are forever grateful to the entire team.",
  },
  {
    name: "Tashi Lepcha",
    location: "Gangtok, Sikkim",
    quote:
      "The 12-step programme and individual therapy sessions were transformative. The staff truly cares about each patient's recovery journey. Highly recommended for anyone seeking professional help.",
  },
  {
    name: "Rupam Debbarma",
    location: "Agartala, Tripura",
    quote:
      "After years of struggling, ASCEND’s holistic and personalised approach helped me break free from addiction. Their family counselling sessions empowered my loved ones with understanding and support, making my recovery journey stronger and more sustainable.",
  },
  {
    name: "Sultanath Saikh",
    location: "Kochi, Kerala",
    quote:
      "World-class facility with exceptional medical care. The combination of psychiatric treatment and therapeutic activities created the perfect environment for thorough healing.",
  },
];

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () =>
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-16"
        >
          <span className="text-primary text-xs sm:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] font-medium">
            Testimonials
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground mt-2 sm:mt-3">
            Stories of <span className="gradient-text">Transformation</span>
          </h2>
        </m.div>

        {/* Testimonial Slider */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            <div className="min-h-[270px] sm:min-h-[290px] flex items-center">
              <AnimatePresence mode="wait">
                <m.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="testimonial-card text-center px-4 sm:px-8 w-full"
                >
                  <Quote className="w-8 h-8 sm:w-12 sm:h-12 text-primary/30 mx-auto mb-4 sm:mb-6" aria-hidden="true" />
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-foreground/85 font-display italic leading-relaxed mb-6 sm:mb-8">
                    "{testimonials[currentIndex].quote}"
                  </p>
                  <div>
                    <p className="font-display text-lg sm:text-xl text-foreground">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-muted-foreground text-xs sm:text-sm">
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10">
              <button
                type="button"
                onClick={prev}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Dots */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {testimonials.map((_, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "w-6 sm:w-8 bg-primary"
                        : "w-2 bg-border hover:bg-muted-foreground"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            <div className="text-center mt-8">
              <a
                href="https://share.google/Zqh3tjosK3vrkssVc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-primary font-medium hover:underline"
              >
                Read verified patient &amp; family reviews on Google Business Profile
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
