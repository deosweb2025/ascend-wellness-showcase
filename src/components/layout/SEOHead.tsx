import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export interface ArticleOGMeta {
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageType?: string;
  ogType?: "website" | "article";
  articleMeta?: ArticleOGMeta;
  noindex?: boolean;
}

const SITE_ORIGIN = "https://ascendindia.org.in";
const SITE_NAME = "ASCEND – Premium Rehabilitation Centre Kolkata";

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

const inferImageMimeType = (url: string): string => {
  const cleanUrl = url.split("?")[0].toLowerCase();
  if (cleanUrl.endsWith(".png")) return "image/png";
  if (cleanUrl.endsWith(".webp")) return "image/webp";
  return "image/jpeg";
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
  "psychological-psychiatric-opd-kolkata-salt-lake-guide":
    "Psychological & Psychiatric OPD Guide",
};

export const SEOHead = ({
  title,
  description,
  keywords,
  canonical,
  ogImage = `${SITE_ORIGIN}/hero-home.jpg`,
  ogImageAlt,
  ogImageWidth = 1200,
  ogImageHeight = 630,
  ogImageType,
  ogType = "website",
  articleMeta,
  noindex = false,
}: SEOProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Update Document Title cleanly without duplicating brand/city suffixes
    const fullTitle = title
      ? /ascend/i.test(title)
        ? title
        : `${title} | ASCEND Kolkata`
      : DEFAULT_TITLE;
    document.title = fullTitle;

    // Helper to update or create a meta element
    const updateMetaTag = (
      selector: string,
      attrName: "name" | "property",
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
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const pageCanonical = canonical || `${SITE_ORIGIN}${cleanPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", pageCanonical);

    // 5. Full Open Graph & Twitter Tags
    const absoluteOgImage = toAbsoluteUrl(ogImage);
    const resolvedImageAlt = ogImageAlt || fullTitle;
    const resolvedImageType = ogImageType || inferImageMimeType(absoluteOgImage);

    updateMetaTag('meta[property="og:type"]', "property", "og:type", ogType);
    updateMetaTag('meta[property="og:site_name"]', "property", "og:site_name", SITE_NAME);
    updateMetaTag('meta[property="og:locale"]', "property", "og:locale", "en_IN");
    updateMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    updateMetaTag('meta[property="og:description"]', "property", "og:description", pageDescription);
    updateMetaTag('meta[property="og:url"]', "property", "og:url", pageCanonical);
    updateMetaTag('meta[property="og:image"]', "property", "og:image", absoluteOgImage);
    updateMetaTag('meta[property="og:image:secure_url"]', "property", "og:image:secure_url", absoluteOgImage);
    updateMetaTag('meta[property="og:image:type"]', "property", "og:image:type", resolvedImageType);
    updateMetaTag('meta[property="og:image:width"]', "property", "og:image:width", String(ogImageWidth));
    updateMetaTag('meta[property="og:image:height"]', "property", "og:image:height", String(ogImageHeight));
    updateMetaTag('meta[property="og:image:alt"]', "property", "og:image:alt", resolvedImageAlt);

    updateMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    updateMetaTag('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    updateMetaTag('meta[name="twitter:description"]', "name", "twitter:description", pageDescription);
    updateMetaTag('meta[name="twitter:url"]', "name", "twitter:url", pageCanonical);
    updateMetaTag('meta[name="twitter:image"]', "name", "twitter:image", absoluteOgImage);
    updateMetaTag('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", resolvedImageAlt);

    // 6. Clean up previous article:* tags, then inject when ogType === "article"
    document.querySelectorAll('meta[property^="article:"]').forEach((el) => el.remove());

    if (ogType === "article" && articleMeta) {
      const addArticleMeta = (property: string, content: string) => {
        const meta = document.createElement("meta");
        meta.setAttribute("property", property);
        meta.setAttribute("content", content);
        document.head.appendChild(meta);
      };

      if (articleMeta.publishedTime) {
        addArticleMeta("article:published_time", articleMeta.publishedTime);
      }
      if (articleMeta.modifiedTime) {
        addArticleMeta("article:modified_time", articleMeta.modifiedTime);
      }
      if (articleMeta.author) {
        addArticleMeta("article:author", articleMeta.author);
      }
      if (articleMeta.section) {
        addArticleMeta("article:section", articleMeta.section);
      }
      if (articleMeta.tags?.length) {
        for (const tag of articleMeta.tags) {
          addArticleMeta("article:tag", tag);
        }
      }
    }

    // 7. Dynamic BreadcrumbList JSON-LD per route (remove on noindex)
    const existingBreadcrumb = document.getElementById("seo-breadcrumbs");
    if (noindex) {
      existingBreadcrumb?.remove();
    } else {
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

      let breadcrumbScript = existingBreadcrumb as HTMLScriptElement | null;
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
  }, [
    pathname,
    title,
    description,
    keywords,
    canonical,
    ogImage,
    ogImageAlt,
    ogImageWidth,
    ogImageHeight,
    ogImageType,
    ogType,
    articleMeta,
    noindex,
  ]);

  return null;
};
