import { useEffect } from "react";

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noindex?: boolean;
}

const SITE_ORIGIN = "https://ascendindia.org.in";

const DEFAULT_KEYWORDS =
  "best rehabilitation centre in kolkata, best rehab in kolkata, best de-addiction centre in kolkata, nesha mukti kendra in kolkata, nasha mukti kendra in kolkata, premium rehab centre in kolkata, premium rehabilitation centre in kolkata, rehab center in kolkata, alcohol rehabilitation centre in kolkata, detoxification center in kolkata";

const DEFAULT_TITLE =
  "ASCEND – Best Rehabilitation & De-Addiction Centre in Kolkata";

const DEFAULT_DESCRIPTION =
  "ASCEND is the best rehabilitation centre & premium rehab in Kolkata (Salt Lake, Sector 3). Licensed de-addiction centre, Nesha & Nasha Mukti Kendra, medical detox, and 24/7 psychiatric care.";

const toAbsoluteUrl = (url: string) => {
  if (!url) return `${SITE_ORIGIN}/hero-home.jpg`;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${SITE_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
};

const ROUTE_LABELS: Record<string, string> = {
  about: "About Us",
  services: "Services",
  gallery: "Gallery",
  articles: "Articles",
  faq: "FAQ",
  contact: "Contact Us",
  rehabilitation: "Premium In-House Rehabilitation",
  opd: "Psychological & Psychiatric OPD",
  daycare: "Post-Rehabilitation Daycare",
  family: "Family Support & Counselling",
  education: "Informal Education for Children",
};

export const SEOHead = ({
  title,
  description,
  keywords,
  canonical,
  ogImage = `${SITE_ORIGIN}/hero-home.jpg`,
  ogType = "website",
  noindex = false,
}: SEOProps) => {
  useEffect(() => {
    // 1. Update Document Title cleanly without duplicating brand/city suffixes
    const fullTitle = title
      ? /ascend/i.test(title)
        ? title
        : `${title} | ASCEND Kolkata`
      : DEFAULT_TITLE;
    document.title = fullTitle;

    // Helper to update meta element
    const updateMetaTag = (
      selector: string,
      attrName: string,
      attrVal: string,
      contentVal: string
    ) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute("content", contentVal);
    };

    // 2. Robots directive (noindex for 404, rich index for valid pages)
    updateMetaTag(
      'meta[name="robots"]',
      "name",
      "robots",
      noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    // 3. Description & Keywords
    const pageDescription = description || DEFAULT_DESCRIPTION;
    const pageKeywords = keywords
      ? `${keywords}, ${DEFAULT_KEYWORDS}`
      : DEFAULT_KEYWORDS;

    updateMetaTag('meta[name="description"]', "name", "description", pageDescription);
    updateMetaTag('meta[name="keywords"]', "name", "keywords", pageKeywords);

    // 4. Canonical Tag (normalize without trailing slash except root)
    const pathname = window.location.pathname;
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const pageCanonical = canonical || `${SITE_ORIGIN}${cleanPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", pageCanonical);

    // 5. OpenGraph & Twitter Tags (ensure absolute image URL)
    const absoluteOgImage = toAbsoluteUrl(ogImage);
    updateMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    updateMetaTag('meta[property="og:description"]', "property", "og:description", pageDescription);
    updateMetaTag('meta[property="og:url"]', "property", "og:url", pageCanonical);
    updateMetaTag('meta[property="og:image"]', "property", "og:image", absoluteOgImage);
    updateMetaTag('meta[property="og:type"]', "property", "og:type", ogType);

    updateMetaTag('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    updateMetaTag('meta[name="twitter:description"]', "name", "twitter:description", pageDescription);
    updateMetaTag('meta[name="twitter:url"]', "name", "twitter:url", pageCanonical);
    updateMetaTag('meta[name="twitter:image"]', "name", "twitter:image", absoluteOgImage);

    // 6. Dynamic BreadcrumbList JSON-LD per route
    if (!noindex) {
      const segments = cleanPath.split("/").filter(Boolean);
      const itemListElement = [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_ORIGIN}/`,
        },
        ...segments.map((seg, idx) => {
          const pathUpTo = `/${segments.slice(0, idx + 1).join("/")}`;
          const label =
            ROUTE_LABELS[seg] ||
            seg
              .split("-")
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(" ");
          return {
            "@type": "ListItem",
            position: idx + 2,
            name: label,
            item: `${SITE_ORIGIN}${pathUpTo}`,
          };
        }),
      ];

      let breadcrumbScript = document.getElementById("seo-breadcrumbs") as HTMLScriptElement | null;
      if (!breadcrumbScript) {
        breadcrumbScript = document.createElement("script");
        breadcrumbScript.id = "seo-breadcrumbs";
        breadcrumbScript.type = "application/ld+json";
        document.head.appendChild(breadcrumbScript);
      }
      breadcrumbScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement,
      });
    }
  }, [title, description, keywords, canonical, ogImage, ogType, noindex]);

  return null;
};
