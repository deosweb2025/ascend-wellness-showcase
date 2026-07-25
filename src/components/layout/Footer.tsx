import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUp,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import { motion } from "framer-motion";
import logo from "@/assets/ascend-logo.png";
import { services } from "@/data/services";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Brand Story", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact Us", path: "/contact" },
];

// Removed static services array, using shared data instead

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src={logo}
              alt="ASCEND"
              width="192"
              height="192"
              className="block h-24 sm:h-28 w-auto mb-2"
              loading="lazy"
              decoding="async"
            />
            <p className="text-background/70 text-sm leading-relaxed mb-4 sm:mb-6">
              ASCEND is a premium rehabilitation centre in Salt Lake, Kolkata,
              offering world-class recovery programmes & VIP Treatment with compassion and
              expertise.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://www.facebook.com/indiascend"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center text-background/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/indiaascend"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center text-background/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@AscendIndiaFF3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center text-background/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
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
          </div>

          {/* Contact Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="font-display text-lg sm:text-xl mb-4 sm:mb-6">
              Contact Us
            </h2>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-background/70 text-sm">
                  FF3, Sector 3, Salt Lake,
                  <br />
                  Kolkata – 700 106
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+919331868412"
                  className="text-background/70 hover:text-background text-sm transition-colors"
                >
                  +91 93318 68412
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:help@ascendindia.org.in"
                  className="text-background/70 hover:text-background text-sm transition-colors break-all"
                >
                  help@ascendindia.org.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-background/70 text-sm">
                  <p>Mon – Fri: 8:30 AM – 5:00 PM</p>
                  <p>Sat – Sun: Closed</p>
                  <p className="text-primary mt-1">24/7 Emergency Services</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/10 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
            <p className="text-background/50 text-xs sm:text-sm text-center md:text-left">
              © {new Date().getFullYear()} ASCEND – Premium Rehabilitation
              Centre. || Developed & Maintained by{" "}
              <a href="https://teamdeoskolkata.in/" target="_blank">
                <span className="text-accent font-semibold">
                  Digital Exposure Online Services
                </span>
              </a>
            </p>
            <div className="flex flex-col items-center md:items-end gap-1 text-xs sm:text-sm text-background/50">
              <span>
                <a href="https://ascendindiaseoblog.blogspot.com/2026/06/best-premium-affordable-vip-treatment.html" target="_blank">
                Best Premium VIP Treatment Affordable Rehabilitation & De-Addiction Centre,
                Saltlake, Kolkata
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
