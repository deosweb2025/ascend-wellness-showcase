import { useEffect, useMemo, useState } from "react";
import { PageLayout } from "@/components/layout";
import { BookOpen, Search, X, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { articlesMeta as articles, ArticleCategory } from "@/data/articlesMeta";
import { ArticleCard } from "@/components/ArticleCard";
import { AppointmentModal } from "@/components/AppointmentModal";

type FilterOption = "All" | ArticleCategory;

const CATEGORIES: FilterOption[] = [
  "All",
  "De-addiction & Rehab",
  "Facility & Infrastructure",
  "Clinical Team",
  "Programmes & Care",
  "Recovery Stories",
];

const getArticleTimestamp = (dateStr: string) => {
  const ts = Date.parse(`${dateStr} UTC`);
  return Number.isNaN(ts) ? 0 : ts;
};

const Articles = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sortedArticles = useMemo(
    () =>
      [...articles].sort(
        (a, b) => getArticleTimestamp(b.date) - getArticleTimestamp(a.date)
      ),
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.keywords.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [sortedArticles, selectedCategory, searchQuery]);

  const blogSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": "https://ascendindia.org.in/articles#blog",
      "name": "ASCEND Rehabilitation, De-Addiction & Psychiatric OPD Insights Blog",
      "description":
        "Evidence-based guides on psychological & psychiatric OPD, alcohol rehabilitation, drug de-addiction, Nesha & Nasha Mukti Kendra care, infrastructure, clinical experts, and recovery stories from ASCEND Kolkata.",
      "url": "https://ascendindia.org.in/articles",
      "inLanguage": "en-IN",
      "publisher": {
        "@type": "Organization",
        "@id": "https://ascendindia.org.in/#organization",
        "name": "ASCEND – Premium Rehabilitation Centre",
      },
      "blogPost": sortedArticles.map((a) => {
        const ts = getArticleTimestamp(a.date);
        const isoDate = ts ? new Date(ts).toISOString().split("T")[0] : "2026-04-22";
        const absImg = a.image.startsWith("http")
          ? a.image
          : `https://ascendindia.org.in${a.image.startsWith("/") ? "" : "/"}${a.image}`;
        return {
          "@type": "BlogPosting",
          "headline": a.title,
          "description": a.excerpt,
          "image": absImg,
          "datePublished": isoDate,
          "keywords": a.keywords,
          "url": `https://ascendindia.org.in/articles/${a.slug}`,
          "author": {
            "@type": "Person",
            "name": a.author,
          },
        };
      }),
    }),
    [sortedArticles]
  );

  return (
    <PageLayout
      seoProps={{
        title: "De-Addiction, Rehab & Psychiatric OPD Articles | ASCEND Kolkata",
        description:
          "Read recovery guides and clinical insights from ASCEND Kolkata: Psychological & Psychiatric OPD care, alcohol rehab, Nesha & Nasha Mukti Kendra care, Salt Lake infrastructure, WFH support, and clinical experts.",
        keywords:
          "psychological and psychiatric opd in kolkata, best rehabilitation centre in kolkata, alcohol rehabilitation centre in kolkata, nesha mukti kendra in kolkata, nasha mukti kendra in kolkata, best de-addiction centre in kolkata, best rehab in kolkata",
        canonical: "https://ascendindia.org.in/articles",
        ogImage: articles[0]?.image,
        ogImageAlt: "ASCEND Kolkata De-Addiction & Recovery Articles",
        ogImageWidth: 1000,
        ogImageHeight: 1000,
        ogType: "website",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-secondary/50 pt-40 md:pt-48 pb-12 sm:pb-16 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 motion-reduce:animate-none">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-8 rotate-12 transition-transform hover:rotate-0 duration-500">
              <BookOpen className="w-10 h-10 text-primary" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground mb-6 leading-tight">
              Insights &amp; Success Stories
            </h1>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Expert clinical guides on{" "}
              <Link to="/services/opd" className="text-primary font-medium hover:underline">
                Psychological &amp; Psychiatric OPD care
              </Link>
              ,{" "}
              <Link to="/services/rehabilitation" className="text-primary font-medium hover:underline">
                alcohol rehabilitation, Nesha Mukti Kendra care, and de-addiction in Kolkata
              </Link>
              , plus real stories of lasting transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Category Filter Bar */}
      <section className="bg-background pt-10 pb-2">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles (e.g. OPD, psychiatrist, alcohol, WFH, Nasha Mukti)..."
              aria-label="Search articles"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-secondary/50 border border-border/60 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear article search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            role="tablist"
            aria-label="Article categories"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === "All"
                  ? articles.length
                  : articles.filter((a) => a.category === category).length;
              return (
                <button
                  type="button"
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "bg-secondary/70 text-foreground hover:bg-secondary"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding bg-background pt-8 sm:pt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {filteredArticles.map((article, index) => (
                <ArticleCard key={article.id} article={article} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-secondary/20 rounded-3xl border border-border/50 max-w-xl mx-auto px-6">
              <p className="font-display text-2xl text-foreground mb-2">
                No matching articles found
              </p>
              <p className="text-muted-foreground text-sm mb-6">
                Try clearing your search term or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:shadow-glow transition-all"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Confidential Consultation CTA */}
      <section className="py-14 sm:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl mb-4">
            Speak Confidentially with Our Kolkata Rehab Specialists
          </h2>
          <p className="text-primary-foreground/85 text-sm sm:text-base mb-8">
            Residential Rehabilitation is open 24×7 every day. OPD consultations run Tuesday – Sunday, 11:00 AM – 8:00 PM (closed Mondays).
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <AppointmentModal>
              <button
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-foreground text-primary rounded-full font-semibold hover:scale-105 transition-all shadow-elevated"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </button>
            </AppointmentModal>
            <a
              href="tel:+919331868412"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary-foreground/40 rounded-full font-semibold hover:bg-primary-foreground/10 transition-all"
            >
              <Phone className="w-4 h-4" />
              +91 93318 68412
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Articles;
