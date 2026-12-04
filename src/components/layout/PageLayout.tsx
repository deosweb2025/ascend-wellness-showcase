import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingButtons from "./FloatingButtons";
import { SEOHead, SEOProps } from "./SEOHead";

interface PageLayoutProps {
  children: ReactNode;
  seoProps?: SEOProps;
}

export const PageLayout = ({ children, seoProps }: PageLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <SEOHead {...seoProps} />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default PageLayout;
