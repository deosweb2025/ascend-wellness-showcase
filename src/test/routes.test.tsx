import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { render, cleanup, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import fs from "node:fs";
import path from "node:path";

import { articles } from "@/data/articles";
import Index from "@/pages/Index";
import Services from "@/pages/Services";
import OPD from "@/pages/OPD";
import ServiceDetail from "@/pages/ServiceDetail";
import About from "@/pages/About";
import Gallery from "@/pages/Gallery";
import Articles from "@/pages/Articles";
import ArticleDetail from "@/pages/ArticleDetail";
import FAQ from "@/pages/FAQ";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

const getMeta = (selector: string) =>
  document.querySelector(selector)?.getAttribute("content");

function renderRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/opd" element={<OPD />} />
        <Route path="/services/:serviceId" element={<ServiceDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:slug" element={<ArticleDetail />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Full Website Route Rendering & Open Graph Integration", () => {
  beforeAll(() => {
    class MockIntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      value: MockIntersectionObserver,
    });
    Object.defineProperty(window, "scrollTo", {
      writable: true,
      value: () => {},
    });
  });

  afterEach(() => {
    cleanup();
    document.head.innerHTML = "";
  });

  const routeCases: Array<{
    path: string;
    expectedType: "website" | "article";
    expectedUrl: string;
    titleIncludes: string;
  }> = [
    { path: "/", expectedType: "website", expectedUrl: "https://ascendindia.org.in/", titleIncludes: "ASCEND" },
    { path: "/services", expectedType: "website", expectedUrl: "https://ascendindia.org.in/services", titleIncludes: "Services" },
    { path: "/services/rehabilitation", expectedType: "website", expectedUrl: "https://ascendindia.org.in/services/rehabilitation", titleIncludes: "Rehabilitation" },
    { path: "/services/opd", expectedType: "website", expectedUrl: "https://ascendindia.org.in/services/opd", titleIncludes: "Psychological & Psychiatric OPD" },
    { path: "/about", expectedType: "website", expectedUrl: "https://ascendindia.org.in/about", titleIncludes: "About ASCEND" },
    { path: "/gallery", expectedType: "website", expectedUrl: "https://ascendindia.org.in/gallery", titleIncludes: "Gallery" },
    { path: "/articles", expectedType: "website", expectedUrl: "https://ascendindia.org.in/articles", titleIncludes: "Articles" },
    { path: "/articles/lost-found-journey-back-to-life", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/lost-found-journey-back-to-life", titleIncludes: "Lost & Found" },
    { path: "/articles/ascend-infrastructure-healing-environment-kolkata", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/ascend-infrastructure-healing-environment-kolkata", titleIncludes: "Infrastructure" },
    { path: "/articles/working-professionals-wfh-rehab-mobile-laptop-allowed", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/working-professionals-wfh-rehab-mobile-laptop-allowed", titleIncludes: "Work-From-Home" },
    { path: "/articles/why-ascend-kolkata-best-rehabilitation-centre", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/why-ascend-kolkata-best-rehabilitation-centre", titleIncludes: "Best Rehabilitation Centre" },
    { path: "/articles/alcohol-rehabilitation-centre-kolkata-detox-recovery", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/alcohol-rehabilitation-centre-kolkata-detox-recovery", titleIncludes: "Alcohol Rehabilitation" },
    { path: "/articles/nesha-nasha-mukti-kendra-kolkata-salt-lake", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/nesha-nasha-mukti-kendra-kolkata-salt-lake", titleIncludes: "Nasha Mukti Kendra" },
    { path: "/articles/best-de-addiction-centre-kolkata-medical-detox-care", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/best-de-addiction-centre-kolkata-medical-detox-care", titleIncludes: "Best De-Addiction Centre" },
    { path: "/articles/ascend-the-best-rehabilitation-centre-in-kolkata", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/ascend-the-best-rehabilitation-centre-in-kolkata", titleIncludes: "The Best Rehabilitation Centre in Kolkata" },
    { path: "/articles/ascend-addiction-treatment-centre-in-kolkata", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/ascend-addiction-treatment-centre-in-kolkata", titleIncludes: "Addiction Treatment Centre in Kolkata" },
    { path: "/articles/psychological-psychiatric-opd-kolkata-salt-lake-guide", expectedType: "article", expectedUrl: "https://ascendindia.org.in/articles/psychological-psychiatric-opd-kolkata-salt-lake-guide", titleIncludes: "Psychological & Psychiatric OPD in Kolkata" },
    { path: "/faq", expectedType: "website", expectedUrl: "https://ascendindia.org.in/faq", titleIncludes: "FAQs" },
    { path: "/contact", expectedType: "website", expectedUrl: "https://ascendindia.org.in/contact", titleIncludes: "Contact" },
  ];

  for (const rc of routeCases) {
    it(`renders ${rc.path} cleanly with complete Open Graph tags`, async () => {
      renderRoute(rc.path);
      await waitFor(() => {
        expect(document.title).toContain(rc.titleIncludes);
      });

      expect(getMeta('meta[property="og:type"]')).toBe(rc.expectedType);
      expect(getMeta('meta[property="og:url"]')).toBe(rc.expectedUrl);
      expect(getMeta('meta[property="og:title"]')).toBe(document.title);
      expect(getMeta('meta[property="og:description"]')).toBeTruthy();
      expect(getMeta('meta[property="og:image"]')).toMatch(/^https:\/\/ascendindia\.org\.in\//);
      expect(getMeta('meta[property="og:image:secure_url"]')).toBe(getMeta('meta[property="og:image"]'));
      expect(getMeta('meta[property="og:image:alt"]')).toBeTruthy();
      expect(getMeta('meta[property="og:site_name"]')).toBeTruthy();
      expect(getMeta('meta[property="og:locale"]')).toBe("en_IN");
      expect(getMeta('meta[name="twitter:card"]')).toBe("summary_large_image");
      expect(getMeta('meta[name="twitter:image:alt"]')).toBeTruthy();

      if (rc.expectedType === "article") {
        expect(getMeta('meta[property="article:published_time"]')).toBeTruthy();
        expect(getMeta('meta[property="article:author"]')).toBeTruthy();
      } else {
        expect(document.querySelectorAll('meta[property^="article:"]')).toHaveLength(0);
      }
    });
  }

  it("displays verified dynamic-by-year figures on homepage stats (15+ in 2026, 16+ in 2027)", () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date("2026-06-15T12:00:00Z"));
      const { getByText, queryByText, unmount } = renderRoute("/");
      expect(getByText("15+")).toBeInTheDocument();
      expect(getByText("24/7")).toBeInTheDocument();
      expect(getByText("1000+")).toBeInTheDocument();
      expect(getByText("100%")).toBeInTheDocument();
      expect(queryByText("0+")).toBeNull();
      expect(queryByText("0/7")).toBeNull();
      unmount();

      vi.setSystemTime(new Date("2027-01-01T12:00:00Z"));
      const view2027 = renderRoute("/");
      expect(view2027.getByText("16+")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("renders dedicated OPD page with Clinical Associates filter, OPD hours, spaces, and 7980378158 phone", async () => {
    const { getByRole, getByText, getAllByRole, queryByText } = renderRoute("/services/opd");
    await waitFor(() => {
      expect(document.title).toContain("Psychological & Psychiatric OPD");
    });

    expect(getByText(/OPD Hours: Tue – Sun, 11:00 AM – 8:00 PM/i)).toBeInTheDocument();
    const opdHeroLead = getByText(/specialized person-centred counselling for addiction, alcoholism, lifestyle & behavioral disorders in Salt Lake, Kolkata/i);
    expect(opdHeroLead).toHaveClass("w-full");
    expect(opdHeroLead.className).toContain("Times_New_Roman");
    expect(getByText("Dr. Suparna Roy Chatterjee")).toBeInTheDocument();
    expect(getByText("Ms. Chandrani Sadhukhan")).toBeInTheDocument();
    expect(getByText("Ms. Rajosri Dhar")).toBeInTheDocument();
    expect(getByText("Family Lounge")).toBeInTheDocument();

    const opdTelLinks = getAllByRole("link", { name: /79803 78158|Call now/i });
    expect(opdTelLinks.some((el) => el.getAttribute("href") === "tel:+917980378158")).toBe(true);
    const floatingWhatsapp = getByRole("link", { name: /WhatsApp chat/i });
    expect(floatingWhatsapp.getAttribute("href")).toContain("https://wa.me/917980378158");
    expect(document.body.innerHTML).not.toContain("93318");

    const opdGmbLinks = getAllByRole("link", { name: /Google Business Profile|Google Profile/i });
    expect(opdGmbLinks.length).toBeGreaterThan(0);
    for (const gmbLink of opdGmbLinks) {
      expect(gmbLink.getAttribute("href")).toBe("https://share.google/vxV4c5YYN7v5dlu7E");
    }

    const opdBookingLinks = getAllByRole("link", {
      name: /Book OPD Consultation|Book OPD Visit/i,
    });
    expect(opdBookingLinks).toHaveLength(3);
    for (const bookingLink of opdBookingLinks) {
      expect(bookingLink).toHaveAttribute("href", "https://ascend.pbsboss.com/booking/");
      expect(bookingLink).toHaveAttribute("target", "_blank");
      expect(bookingLink).toHaveAttribute("rel", "noopener noreferrer");
    }

    fireEvent.click(getByRole("tab", { name: /Doctors \(4\)/i }));
    expect(getByText("Dr. Arunangshu Poddar")).toBeInTheDocument();
    expect(queryByText("Ms. Pallavi Majumder")).toBeNull();

    fireEvent.click(getByRole("tab", { name: /Psychologists \(5\)/i }));
    expect(getByText("Ms. Pallavi Majumder")).toBeInTheDocument();
    expect(queryByText("Dr. N. K. Mondal")).toBeNull();
  });

  it("opens appointment popup from navbar Book Appointment buttons and redirects OPD option to pbsboss", async () => {
    const { getAllByRole, getByRole, getByText, queryByRole } = renderRoute("/");

    const bookButtons = getAllByRole("button", { name: /Book Appointment/i });
    expect(bookButtons.length).toBeGreaterThanOrEqual(2);

    // Click Navbar Book Appointment button (first button in header)
    fireEvent.click(bookButtons[0]);

    const dialog = await waitFor(() => getByRole("dialog"));
    expect(dialog).toBeInTheDocument();
    expect(getByText("What service are you looking for?")).toBeInTheDocument();

    const opdOption = getByRole("link", { name: /OPD/i });
    expect(opdOption).toHaveAttribute("href", "https://ascend.pbsboss.com/booking/");
    expect(opdOption).toHaveAttribute("target", "_blank");
    expect(opdOption).toHaveAttribute("rel", "noopener noreferrer");

    // Verify Residential Rehabilitation option still opens its form
    fireEvent.click(getByRole("button", { name: /Residential Rehabilitation/i }));
    expect(getByText("Type of addiction:")).toBeInTheDocument();

    // Close dialog and test mobile drawer Book Appointment button
    fireEvent.click(getByRole("button", { name: /Close/i }));
    await waitFor(() => {
      expect(queryByRole("dialog")).toBeNull();
    });

    fireEvent.click(getByRole("button", { name: /Toggle mobile menu/i }));
    const mobileBookButtons = getAllByRole("button", { name: /Book Appointment/i });
    fireEvent.click(mobileBookButtons[mobileBookButtons.length - 1]);

    await waitFor(() => {
      expect(getByRole("dialog")).toBeInTheDocument();
    });
    expect(getByRole("link", { name: /OPD/i })).toHaveAttribute(
      "href",
      "https://ascend.pbsboss.com/booking/"
    );
  });

  it("renders footer Justdial link with accessible label", () => {
    const { getByRole } = renderRoute("/");
    const jdBadge = getByRole("link", { name: /Visit ASCEND Justdial Profile/i });
    expect(jdBadge).toHaveAttribute("href", "https://jsdl.in/DT-37L3B99ZA93");
  });

  it("renders 404 page with noindex", async () => {
    renderRoute("/does-not-exist");
    await waitFor(() => {
      expect(document.title).toContain("404");
    });
    expect(getMeta('meta[name="robots"]')).toBe("noindex, nofollow");
  });

  it("assigns a unique author name and unique passport avatar to every article", () => {
    const uniqueNames = new Set(articles.map((a) => a.author));
    const uniqueAvatars = new Set(articles.map((a) => a.authorAvatar));
    expect(uniqueNames.size).toBe(articles.length);
    expect(uniqueAvatars.size).toBe(articles.length);
    expect(articles.length).toBe(15);
  });

  it("renders Articles newest-first with OPD blog searchable and OPD detail CTA linking to pbsboss", async () => {
    const { getAllByRole, getByLabelText, queryByText } = renderRoute("/articles");
    await waitFor(() => {
      expect(document.title).toContain("Articles");
    });

    const articleHeadings = getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(articleHeadings[0]).toContain("Psychological & Psychiatric OPD in Kolkata");

    const searchInput = getByLabelText("Search articles");
    fireEvent.change(searchInput, { target: { value: "Dr. Suparna" } });
    expect(getAllByRole("heading", { level: 2 })[0].textContent).toContain(
      "Psychological & Psychiatric OPD in Kolkata"
    );
    expect(queryByText("Lost & Found – A Journey Back to Life")).toBeNull();
  });

  it("renders OPD blog detail with UTC-accurate published date and direct OPD booking CTA", async () => {
    const { getByRole, getAllByRole } = renderRoute("/articles/psychological-psychiatric-opd-kolkata-salt-lake-guide");
    await waitFor(() => {
      expect(document.title).toContain("Psychological & Psychiatric OPD in Kolkata");
    });

    expect(getMeta('meta[property="article:published_time"]')).toBe("2026-12-26T00:00:00+05:30");
    const ctaBooking = getByRole("link", { name: /Book OPD Consultation/i });
    expect(ctaBooking).toHaveAttribute("href", "https://ascend.pbsboss.com/booking/");
    const deskPhones = getAllByRole("link", { name: /\+91 79803 78158/i });
    expect(deskPhones.length).toBeGreaterThanOrEqual(2);
    for (const phoneLink of deskPhones) {
      expect(phoneLink).toHaveAttribute("href", "tel:+917980378158");
    }
  });

  it("verifies vercel.json OG rewrites match generated dist/og HTML shells when built", () => {
    const distOgDir = path.resolve("dist/og");
    if (!fs.existsSync(distOgDir)) return;
    const vercel = JSON.parse(fs.readFileSync(path.resolve("vercel.json"), "utf-8"));
    const ogRewrites = vercel.rewrites.filter((r: { destination: string }) =>
      r.destination.startsWith("/og/")
    );
    expect(ogRewrites.length).toBe(26);
    for (const rw of ogRewrites) {
      const targetFile = path.resolve("dist", rw.destination.replace(/^\//, ""));
      expect(fs.existsSync(targetFile)).toBe(true);
      const html = fs.readFileSync(targetFile, "utf-8");
      expect(html).toContain(`<meta property="og:url" content="https://ascendindia.org.in${rw.source}" />`);
      expect(html).not.toContain('href="/hero-home.webp"');
      if (rw.source.startsWith("/articles/")) {
        expect(html).toContain('<link rel="preload" as="image" href="/assets/');
      }
    }
  });
});
