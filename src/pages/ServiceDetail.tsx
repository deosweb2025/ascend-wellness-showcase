import { useParams, Navigate, Link } from "react-router-dom";
import { services } from "@/data/services";
import { PageLayout } from "@/components/layout";
import { ServiceSidebar } from "@/components/layout/ServiceSidebar";
import { m } from "framer-motion";
import { ArrowLeft, CheckCircle2, Phone, Clock } from "lucide-react";
import { AppointmentModal } from "@/components/AppointmentModal";
import { useEffect } from "react";
import { ExpertTeam } from "@/components/ExpertTeam";

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = service.icon;

  return (
    <PageLayout
      seoProps={{
        title: `${service.title} in Kolkata | ASCEND Rehab`,
        description: `${service.description} ASCEND is a premium rehabilitation centre in Kolkata offering ${service.title.toLowerCase()}, de-addiction, and detox recovery.`,
        keywords: `${service.title.toLowerCase()}, best rehabilitation centre in kolkata, best rehab in kolkata, best de-addiction centre in kolkata, nesha mukti kendra in kolkata, rehab center in kolkata`,
        canonical: `https://ascendindia.org.in/services/${service.id}`,
        ogImage: service.image,
        ogImageAlt: `${service.title} – ASCEND Rehabilitation Centre Kolkata`,
        ogImageWidth: 1200,
        ogImageHeight: 800,
        ogType: "website",
      }}
    >
      <div className="pt-40 sm:pt-48 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Sidebar - Desktop */}
            <div className="hidden lg:block lg:w-1/3">
              <ServiceSidebar />
            </div>

            {/* Main Content */}
            <div className="lg:w-2/3">
              <m.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Link
                  to="/services"
                  className="inline-flex items-center text-primary hover:gap-2 transition-all duration-300 mb-6 group"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to All Services
                </Link>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <span className="text-primary text-sm uppercase tracking-widest font-medium">
                      {service.subtitle}
                    </span>
                    <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mt-1">
                      {service.title}
                    </h1>
                    {(service.id === "opd" || service.id === "rehabilitation") && (
                      <p className="inline-flex items-center gap-2 mt-3 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium">
                        <Clock className="w-4 h-4 flex-shrink-0" />
                        {service.id === "opd"
                          ? "OPD Hours: Tue – Sun, 11:00 AM – 8:00 PM (Monday Closed)"
                          : "Open 24/7 Every Day • Round-the-Clock Care"}
                      </p>
                    )}
                  </div>
                </div>

                {service.id === "rehabilitation" || service.id === "opd" ? (
                  <ExpertTeam showMotivators={service.id === "rehabilitation"} />
                ) : (
                  <div className="relative rounded-3xl overflow-hidden mb-10 shadow-elevated group">
                    <img
                      src={service.image}
                      alt={service.title}
                      width="1200"
                      height="675"
                      className="w-full h-auto aspect-[16/9] object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                )}

                <div className="prose prose-lg max-w-none">
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <h2 className="font-display text-2xl text-foreground mb-6">
                    Key Features & Benefits
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4 mb-10">
                    {service.features.map((feature, idx) => (
                      <m.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * idx }}
                        className="flex items-start gap-3 p-4 bg-secondary/30 rounded-2xl border border-secondary/50"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-foreground/90 font-medium">
                          {feature}
                        </span>
                      </m.div>
                    ))}
                  </div>
                </div>

                {/* Mobile Sidebar - Visible on mobile/tablet */}
                <div className="lg:hidden mt-12 mb-12">
                  <ServiceSidebar />
                </div>

                <div className="bg-primary p-8 rounded-3xl text-center text-primary-foreground shadow-glow">
                  <h3 className="font-display text-2xl mb-4">
                    Take the First Step to Recovery
                  </h3>
                  <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                    Our intake coordinators are available to answer your questions
                    and help you find the right level of care for yourself or a
                    loved one.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <AppointmentModal>
                      <button
                        className="w-full sm:w-auto px-8 py-4 bg-primary-foreground text-primary rounded-full font-bold hover:scale-105 transition-all shadow-elevated"
                      >
                        Book a Consultation
                      </button>
                    </AppointmentModal>
                    <a
                      href="tel:+919331868412"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary-foreground/30 rounded-full font-bold hover:bg-primary-foreground/10 transition-all"
                    >
                      <Phone className="w-5 h-5" />
                      +91 93318 68412
                    </a>
                  </div>
                </div>
              </m.div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ServiceDetail;
