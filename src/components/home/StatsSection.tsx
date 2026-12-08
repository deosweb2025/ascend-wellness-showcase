import { Clock, HeartPulse, Users, Sparkles } from "lucide-react";

const FOUNDED_YEAR = 2011;

const getYearsOfExperience = (year = new Date().getFullYear()) =>
  Math.max(15, year - FOUNDED_YEAR);

export const StatsSection = () => {
  const yearsOfExperience = getYearsOfExperience();

  const stats = [
    {
      icon: Clock,
      display: `${yearsOfExperience}+`,
      label: "Years of Experience",
    },
    {
      icon: HeartPulse,
      display: "24/7",
      label: "Emergency Support",
    },
    {
      icon: Users,
      display: "1000+",
      label: "Lives Transformed",
    },
    {
      icon: Sparkles,
      display: "100%",
      label: "Holistic Programmes",
    },
  ];

  return (
    <section className="section-padding-sm bg-secondary/50" aria-label="ASCEND Key Statistics">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-3 sm:p-4">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl sm:rounded-2xl mb-3 sm:mb-4">
                <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" aria-hidden="true" />
              </div>
              <div className="mb-1 sm:mb-2">
                <span className="stat-number text-2xl sm:text-3xl md:text-4xl">
                  {stat.display}
                </span>
              </div>
              <p className="text-muted-foreground text-xs sm:text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
