import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUp,
  ExternalLink,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import logo from "@/assets/ascend-logo.png";
import { services } from "@/data/services";

const GMB_PROFILE_URL = "https://share.google/Zqh3tjosK3vrkssVc";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/sXFTutoU4aWrEfkE8";
const JUSTDIAL_URL = "https://jsdl.in/DT-37L3B99ZA93";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Brand Story", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Articles", path: "/articles" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact Us", path: "/contact" },
];

const formatPhoneDisplay = (raw: string) => {
  const digits = raw.replace(/[^\d]/g, "");
  const local = digits.length > 10 ? digits.slice(-10) : digits;
  return local.length === 10
    ? `+91 ${local.slice(0, 5)} ${local.slice(5)}`
    : raw;
};

export const Footer = ({
  phoneNumber = "+919331868412",
  googleProfileUrl = GMB_PROFILE_URL,
}: {
  phoneNumber?: string;
  googleProfileUrl?: string;
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const displayPhone = formatPhoneDisplay(phoneNumber);

  return (
    <footer className="bg-foreground text-background relative">
      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-5 sm:-top-6 left-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-elevated hover:scale-110 transition-transform duration-300"
        aria-label="Back to top"
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-24 sm:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src={logo}
              alt="ASCEND Rehabilitation Centre Kolkata"
              width="192"
              height="192"
              className="block h-24 sm:h-28 w-auto mb-2"
              loading="lazy"
              decoding="async"
            />
            <p className="text-background/80 text-sm leading-relaxed mb-4 sm:mb-5">
              ASCEND is the Best Rehabilitation Centre in Kolkata, offering
              world-class recovery programmes and VIP treatment with compassion
              and expertise. Our mission is to empower individuals to overcome
              addiction and achieve lasting recovery.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <a
                href="https://www.facebook.com/indiascend"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center text-background/80 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/indiaascend"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center text-background/80 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@AscendIndiaFF3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center text-background/80 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center text-background/80 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Google Business Profile"
                title="View ASCEND on Google Business Profile"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z" />
                </svg>
              </a>
              <a
                href={JUSTDIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center text-background/80 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Justdial Profile"
                title="View ASCEND on Justdial"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="currentColor"
                  fillRule="evenodd"
                  aria-hidden="true"
                >
                  <path d="M8.5 5.5H10.8V14.2C10.8 16.9 9.1 18.5 6.4 18.5C4.5 18.5 3.2 17.6 2.5 16.2L4.4 14.9C4.8 15.8 5.5 16.3 6.4 16.3C7.7 16.3 8.5 15.5 8.5 14.1V5.5Z" />
                  <path d="M18.9 5.5H21.2V18.2H18.9V17.1C18.1 18.0 17.0 18.5 15.6 18.5C13.2 18.5 11.6 16.6 11.6 14.0C11.6 11.4 13.2 9.5 15.6 9.5C17.0 9.5 18.1 10.0 18.9 10.9V5.5ZM16.2 11.6C14.7 11.6 13.8 12.6 13.8 14.0C13.8 15.4 14.7 16.4 16.2 16.4C17.7 16.4 18.8 15.4 18.8 14.0C18.8 12.6 17.7 11.6 16.2 11.6Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-lg sm:text-xl mb-4 sm:mb-6">
              Quick Links
            </h2>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-background transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-display text-lg sm:text-xl mb-4 sm:mb-6">
              Our Services
            </h2>
            <ul className="space-y-2 sm:space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.id}`}
                    className="text-background/70 hover:text-background transition-colors duration-300 text-sm"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Verified Directory Badges (Google Business Profile & Justdial) */}
            <div className="mt-5 flex flex-col items-start gap-2.5">
              <a
                href={googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-background/5 border border-background/15 hover:border-primary/60 hover:bg-background/10 transition-all duration-300 group max-w-full"
                aria-label="Visit ASCEND Google Business Profile for reviews and directions"
              >
                <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </span>
                <div className="min-w-0 text-left">
                  <span className="block text-xs font-semibold text-background group-hover:text-teal-300 transition-colors truncate">
                    Google Business Profile
                  </span>
                  <span className="block text-[11px] text-background/80 truncate">
                    Reviews, Photos &amp; Directions
                  </span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-background/75 group-hover:text-teal-300 transition-colors flex-shrink-0" />
              </a>

              <a
                href={JUSTDIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-background/5 border border-background/15 hover:border-primary/60 hover:bg-background/10 transition-all duration-300 group max-w-full"
                aria-label="Visit ASCEND Justdial Profile for ratings and enquiries"
              >
                <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fillRule="evenodd" aria-hidden="true">
                    <path
                      fill="#0076D7"
                      d="M8.5 5.5H10.8V14.2C10.8 16.9 9.1 18.5 6.4 18.5C4.5 18.5 3.2 17.6 2.5 16.2L4.4 14.9C4.8 15.8 5.5 16.3 6.4 16.3C7.7 16.3 8.5 15.5 8.5 14.1V5.5Z"
                    />
                    <path
                      fill="#FF6B00"
                      d="M18.9 5.5H21.2V18.2H18.9V17.1C18.1 18.0 17.0 18.5 15.6 18.5C13.2 18.5 11.6 16.6 11.6 14.0C11.6 11.4 13.2 9.5 15.6 9.5C17.0 9.5 18.1 10.0 18.9 10.9V5.5ZM16.2 11.6C14.7 11.6 13.8 12.6 13.8 14.0C13.8 15.4 14.7 16.4 16.2 16.4C17.7 16.4 18.8 15.4 18.8 14.0C18.8 12.6 17.7 11.6 16.2 11.6Z"
                    />
                  </svg>
                </span>
                <div className="min-w-0 text-left">
                  <span className="block text-xs font-semibold text-background group-hover:text-teal-300 transition-colors truncate">
                    Justdial Verified Listing
                  </span>
                  <span className="block text-[11px] text-background/80 truncate">
                    Ratings, Reviews &amp; Info
                  </span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-background/75 group-hover:text-teal-300 transition-colors flex-shrink-0" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="font-display text-lg sm:text-xl mb-4 sm:mb-6">
              Contact Us
            </h2>
            <address className="not-italic">
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-teal-300 mt-0.5 flex-shrink-0" />
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/80 hover:text-background text-sm transition-colors group"
                    aria-label="Open ASCEND Salt Lake Kolkata location on Google Maps"
                  >
                    <span>
                      FF3, FF Block, Sector 3, Salt Lake,
                      <br />
                      Near Water Tank No. 12, Kolkata – 700 106
                    </span>
                    <span className="mt-1.5 flex items-center gap-1 text-xs text-teal-300 group-hover:underline">
                      View on Google Maps
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-teal-300 flex-shrink-0" />
                  <a
                    href={`tel:${phoneNumber}`}
                    className="text-background/80 hover:text-background text-sm transition-colors whitespace-nowrap"
                  >
                    {displayPhone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-teal-300 flex-shrink-0" />
                  <a
                    href="mailto:help@ascendindia.org.in"
                    className="text-background/80 hover:text-background text-sm transition-colors break-all"
                  >
                    help@ascendindia.org.in
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-teal-300 mt-0.5 flex-shrink-0" />
                  <div className="text-background/80 text-sm space-y-1">
                    <p>
                      <span className="font-medium text-background">OPD:</span> Tue – Sun, 11:00 AM – 8:00 PM
                    </p>
                    <p className="text-background/70 text-xs">Monday: Closed (OPD)</p>
                    <p className="text-teal-300 font-medium pt-0.5">
                      Rehabilitation: Open 24/7 (Every Day)
                    </p>
                  </div>
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Divider — symmetrically padded on desktop for floating call/WhatsApp buttons */}
        <div className="border-t border-background/10 mt-8 sm:mt-12 pt-6 sm:pt-8 md:px-16 lg:px-20">
          <p className="text-background/75 text-xs sm:text-sm text-center leading-relaxed">
            © {new Date().getFullYear()} ASCEND –{" "}
            <Link
              to="/services/rehabilitation"
              className="hover:text-background hover:underline transition-colors"
            >
              Best Premium Rehabilitation &amp; De-Addiction Centre in Kolkata
            </Link>
            . || Developed &amp; Maintained by{" "}
            <a
              href="https://teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              <span className="text-accent font-semibold">
                Digital Exposure Online Services
              </span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
