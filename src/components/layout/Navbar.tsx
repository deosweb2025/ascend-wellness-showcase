import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/ascend-logo.png";
import { AppointmentModal } from "@/components/AppointmentModal";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Brand Story", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Articles", path: "/articles" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact Us", path: "/contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsAppointmentOpen(false);
  }, [location]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-[45] transition-colors duration-300 ${
          isScrolled || !isHomePage
            ? "bg-background/95 backdrop-blur-md shadow-soft"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <nav className="flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
            {/* LOGO */}
            <Link to="/" className="flex items-center h-full group shrink-0">
              <img
                src={logo}
                alt="ASCEND Premium Rehabilitation Centre"
                width="192"
                height="192"
                className="h-20 sm:h-24 md:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                loading="eager"
                decoding="async"
              />
            </Link>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${
                    isHomePage && !isScrolled
                      ? location.pathname === link.path
                        ? "text-white"
                        : "text-white/90 hover:text-white"
                      : location.pathname === link.path
                        ? "text-primary"
                        : "text-foreground/85 hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA BUTTON */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsAppointmentOpen(true)}
                className="flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Book Appointment
              </button>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 ${
                isHomePage && !isScrolled ? "text-white" : "text-foreground"
              }`}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 z-40 lg:hidden animate-in fade-in duration-200"
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Sidebar */}
          <div className="absolute right-0 top-0 bottom-0 w-72 sm:w-80 bg-background shadow-xl p-6 pt-20 sm:pt-24 pb-8 overflow-y-auto animate-in slide-in-from-right duration-300">
            <nav className="flex flex-col gap-5 sm:gap-6" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-lg font-medium transition-colors ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-foreground/85 hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* MOBILE CTA */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAppointmentOpen(true);
                  }}
                  className="flex items-center justify-center bg-primary text-primary-foreground px-6 py-4 rounded-full font-medium w-full"
                >
                  Book Appointment
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

      <AppointmentModal
        open={isAppointmentOpen}
        onOpenChange={setIsAppointmentOpen}
      />
    </>
  );
};

export default Navbar;
