import { Link, useParams } from "react-router-dom";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export const ServiceSidebar = () => {
  const { serviceId } = useParams();

  return (
    <aside className="bg-foreground/5 dark:bg-foreground/10 p-6 sm:p-8 rounded-3xl sticky top-24 border border-foreground/5">
      <h2 className="font-display text-xl sm:text-2xl mb-6 text-foreground">
        Our Services
      </h2>
      <nav aria-label="Service list">
        <ul className="space-y-4">
          {services.map((service) => {
            const isActive = serviceId === service.id;
            return (
              <li key={service.id}>
                <Link
                  to={`/services/${service.id}`}
                  className={cn(
                    "group flex items-center justify-between text-base sm:text-lg transition-all duration-300",
                    isActive
                      ? "text-primary font-medium"
                      : "text-foreground/75 hover:text-foreground"
                  )}
                >
                  <span className="relative">
                    {service.title}
                    <span
                      className={cn(
                        "absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full transition-all duration-300",
                        isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
                      )}
                    />
                  </span>
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full transition-all duration-300",
                      isActive
                        ? "bg-primary scale-125 shadow-[0_0_8px_rgba(234,179,8,0.5)]"
                        : "bg-foreground/15 group-hover:bg-foreground/30"
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Help Card */}
      <div className="mt-10 p-6 rounded-2xl bg-primary/10 border border-primary/20">
        <h3 className="font-display text-lg mb-2 text-primary">Need Help?</h3>
        <p className="text-sm text-foreground/75 mb-4 line-clamp-2">
          Contact our team for a confidential consultation.
        </p>
        <Link
          to="/contact"
          className="text-primary font-medium text-sm hover:underline"
        >
          Contact Us →
        </Link>
      </div>
    </aside>
  );
};
