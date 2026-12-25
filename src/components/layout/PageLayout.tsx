import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingButtons from "./FloatingButtons";
import { SEOHead, SEOProps } from "./SEOHead";

interface PageLayoutProps {
  children: ReactNode;
  seoProps?: SEOProps;
  floatingPhoneNumber?: string;
  floatingWhatsappMessage?: string;
  googleProfileUrl?: string;
}

export const PageLayout = ({
  children,
  seoProps,
  floatingPhoneNumber,
  floatingWhatsappMessage,
  googleProfileUrl,
}: PageLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <SEOHead {...seoProps} />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer
        phoneNumber={floatingPhoneNumber}
        googleProfileUrl={googleProfileUrl}
      />
      <FloatingButtons
        phoneNumber={floatingPhoneNumber}
        whatsappMessage={floatingWhatsappMessage}
      />
    </div>
  );
};

export default PageLayout;
