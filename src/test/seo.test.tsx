import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { SEOHead } from "@/components/layout/SEOHead";

const getMetaContent = (selector: string) =>
  document.querySelector(selector)?.getAttribute("content");

describe("SEOHead Open Graph & Metadata", () => {
  afterEach(() => {
    cleanup();
    document.head.innerHTML = "";
  });

  it("sets full Open Graph and Twitter tags for website pages", () => {
    render(
      <MemoryRouter initialEntries={["/services"]}>
        <SEOHead
          title="Our Services"
          description="Comprehensive rehab services in Kolkata."
          ogImage="/hero-services.jpg"
          ogImageAlt="ASCEND Services"
          ogImageWidth={1920}
          ogImageHeight={945}
        />
      </MemoryRouter>
    );

    expect(document.title).toBe("Our Services | ASCEND Kolkata");
    expect(getMetaContent('meta[property="og:type"]')).toBe("website");
    expect(getMetaContent('meta[property="og:url"]')).toBe("https://ascendindia.org.in/services");
    expect(getMetaContent('meta[property="og:image"]')).toBe("https://ascendindia.org.in/hero-services.jpg");
    expect(getMetaContent('meta[property="og:image:secure_url"]')).toBe("https://ascendindia.org.in/hero-services.jpg");
    expect(getMetaContent('meta[property="og:image:type"]')).toBe("image/jpeg");
    expect(getMetaContent('meta[property="og:image:width"]')).toBe("1920");
    expect(getMetaContent('meta[property="og:image:height"]')).toBe("945");
    expect(getMetaContent('meta[property="og:image:alt"]')).toBe("ASCEND Services");
    expect(getMetaContent('meta[property="og:locale"]')).toBe("en_IN");
    expect(getMetaContent('meta[name="twitter:card"]')).toBe("summary_large_image");
    expect(getMetaContent('meta[name="twitter:image:alt"]')).toBe("ASCEND Services");
    expect(document.getElementById("seo-breadcrumbs")).not.toBeNull();
  });

  it("sets article:* Open Graph tags for articles and cleans up stale ones", () => {
    const { rerender } = render(
      <MemoryRouter initialEntries={["/articles/test-story"]}>
        <SEOHead
          title="Test Recovery Story"
          description="Story excerpt"
          ogType="article"
          ogImage="/assets/story.png"
          articleMeta={{
            publishedTime: "2026-04-22T00:00:00+05:30",
            modifiedTime: "2026-04-22T00:00:00+05:30",
            author: "Clinical Team",
            section: "Recovery",
            tags: ["Recovery", "Wellness"],
          }}
        />
      </MemoryRouter>
    );

    expect(getMetaContent('meta[property="og:type"]')).toBe("article");
    expect(getMetaContent('meta[property="og:image:type"]')).toBe("image/png");
    expect(getMetaContent('meta[property="article:published_time"]')).toBe("2026-04-22T00:00:00+05:30");
    expect(getMetaContent('meta[property="article:author"]')).toBe("Clinical Team");
    expect(document.querySelectorAll('meta[property="article:tag"]')).toHaveLength(2);

    rerender(
      <MemoryRouter initialEntries={["/about"]}>
        <SEOHead title="About Us" ogType="website" />
      </MemoryRouter>
    );

    expect(getMetaContent('meta[property="og:type"]')).toBe("website");
    expect(document.querySelectorAll('meta[property^="article:"]')).toHaveLength(0);
  });

  it("removes breadcrumbs and sets noindex on 404 pages", () => {
    const { rerender } = render(
      <MemoryRouter initialEntries={["/"]}>
        <SEOHead title="Home" />
      </MemoryRouter>
    );
    expect(document.getElementById("seo-breadcrumbs")).not.toBeNull();

    rerender(
      <MemoryRouter initialEntries={["/missing"]}>
        <SEOHead title="Not Found" noindex />
      </MemoryRouter>
    );

    expect(getMetaContent('meta[name="robots"]')).toBe("noindex, nofollow");
    expect(document.getElementById("seo-breadcrumbs")).toBeNull();
  });
});
