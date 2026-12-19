import {
  Users,
  Repeat,
  UserCheck,
  Flower2,
  Calendar,
  Utensils,
} from "lucide-react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import parallaxImage from "@/assets/parallax-cta.webp";

const features = [
  {
    icon: Users,
    title: "Expert Team",
    description: "Psychiatrists, Psychologists, Peer Motivators & Counsellors",
  },
  {
    icon: Repeat,
    title: "12-Step Model",
    description: "Globally Proven Recovery Programme",
  },
  {
    icon: UserCheck,
    title: "Individual & Group Therapy",
    description: "Personalized Treatment Plans",
  },
  {
    icon: Flower2,
    title: "Non-Religious Meditation",
    description: "Mindfulness & Wellness Practices",
  },
  {
    icon: Calendar,
    title: "Structured Routine",
    description: "Disciplined Daily Schedule",
  },
  {
    icon: Utensils,
    title: "Healthy Meals",
    description: "Nutritious & Tasty Food",
  },
];

export const WhyAscend = () => {
  const { ref, isInView } = useInViewOnce<HTMLElement>({ rootMargin: "-100px" });
  const { ref: bgRef, isInView: shouldLoadBg } = useInViewOnce<HTMLDivElement>({
    rootMargin: "400px",
  });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-foreground"
    >
      {/* Parallax Background (lazy-loaded near viewport) */}
      <div
        ref={bgRef}
        className="absolute inset-0 parallax-bg"
        style={shouldLoadBg ? { backgroundImage: `url(${parallaxImage})` } : undefined}
      />
      <div className="absolute inset-0 bg-foreground/85" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center max-w-3xl mx-auto mb-10 sm:mb-16 px-2 transition-all duration-500 ease-out motion-reduce:transition-none ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="text-teal-300 text-xs sm:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] font-medium">
            Our Difference
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-background mt-2 sm:mt-3 mb-4 sm:mb-6">
            What Sets ASCEND Apart?
          </h2>
          <p className="text-background/85 text-base sm:text-lg">
            We combine clinical excellence with compassionate care to create{" "}
            <br className="hidden sm:inline" />a truly transformative recovery experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              style={{ transitionDelay: `${index * 100}ms` }}
              className={`flex items-start gap-3 sm:gap-4 p-4 sm:p-6 bg-background/10 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-background/15 hover:bg-background/15 transition-all duration-500 ease-out motion-reduce:transition-none ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-300/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-teal-300" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-base sm:text-lg text-background mb-1">
                  {feature.title}
                </h3>
                <p className="text-background/80 text-xs sm:text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAscend;
