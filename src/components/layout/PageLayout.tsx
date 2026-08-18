import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingButtons from "./FloatingButtons";
import { SEOHead, SEOProps } from "./SEOHead";

interface PageLayoutProps {
  children: ReactNode;
  seoProps?: SEOProps;
}

export const PageLayout = ({ children, seoProps }: PageLayoutProps) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <SEOHead {...seoProps} />
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default PageLayout;
