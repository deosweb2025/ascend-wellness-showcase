import { useEffect } from "react";

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
}

const DEFAULT_KEYWORDS =
  "best rehabilitation centre in kolkata, rehab centre in kolkata, alcohol rehabilitation centre in kolkata, nasha mukti kendra in kolkata, luxury rehab centres near kolkata, rehabilitation centre near me, premium rehabilitation centre in kolkata, best de-addiction center in kolkata, premium rehab center in kolkata, detoxification center in kolkata";

const DEFAULT_TITLE =
  "ASCEND - Best Rehabilitation Centre in Kolkata | Premium De-Addiction & Detox Center";

const DEFAULT_DESCRIPTION =
  "ASCEND is the best rehabilitation centre in Kolkata offering luxury alcohol rehab, nasha mukti kendra care, drug de-addiction, detoxification center services, and 24/7 psychiatric care in Salt Lake, Kolkata.";

export const SEOHead = ({
  title,
  description,
  keywords,
  canonical,
  ogImage = "https://ascendindia.org.in/hero-home.jpg",
  ogType = "website",
}: SEOProps) => {
  useEffect(() => {
    // 1. Update Document Title
    const fullTitle = title
      ? `${title} | ASCEND Rehabilitation Centre Kolkata`
      : DEFAULT_TITLE;
    document.title = fullTitle;

    // Helper to update meta element
    const updateMetaTag = (selector: string, attrName: string, attrVal: string, contentVal: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute("content", contentVal);
    };

    // 2. Update Description & Keywords
    const pageDescription = description || DEFAULT_DESCRIPTION;
    const pageKeywords = keywords ? `${keywords}, ${DEFAULT_KEYWORDS}` : DEFAULT_KEYWORDS;

    updateMetaTag('meta[name="description"]', 'name', 'description', pageDescription);
    updateMetaTag('meta[name="keywords"]', 'name', 'keywords', pageKeywords);

    // 3. Update Canonical Tag
    const pageCanonical = canonical || window.location.href;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", pageCanonical);

    // 4. Update OpenGraph Tags
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', pageDescription);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', pageCanonical);
    updateMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
    updateMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);

    // 5. Update Twitter Meta Tags
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
    updateMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

  }, [title, description, keywords, canonical, ogImage, ogType]);

  return null;
};
