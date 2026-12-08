import { useEffect, useMemo, useState } from "react";
import { m } from "framer-motion";
import { PageLayout } from "@/components/layout";
import { BookOpen } from "lucide-react";
import { articles, ArticleCategory } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";

type FilterOption = "All" | ArticleCategory;

const CATEGORIES: FilterOption[] = [
  "All",
  "Facility & Infrastructure",
  "Clinical Team",
  "Programmes & Care",
  "Recovery Stories",
];

const Articles = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All") return articles;
    return articles.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <PageLayout
      seoProps={{
        title: "De-Addiction & Rehabilitation Articles | ASCEND Kolkata",
        description:
          "Read recovery stories and clinical insights from ASCEND, West Bengal's best premium rehabilitation centre in Kolkata—covering campus infrastructure, psychiatrists & psychologists, WFH support, and structured therapy programmes.",
        keywords:
          "best de-addiction centre in kolkata, best rehab in kolkata, west bengal premium rehab centre, ascend infrastructure, nesha mukti kendra in kolkata, rehab center in kolkata",
        canonical: "https://ascendindia.org.in/articles",
        ogImage: articles[0]?.image,
        ogImageAlt: "ASCEND Kolkata De-Addiction & Recovery Articles",
        ogImageWidth: 1000,
        ogImageHeight: 1000,
        ogType: "website",
      }}
    >
      {/* Hero Section */}
      <section className="bg-secondary/50 pt-40 md:pt-48 pb-12 sm:pb-16 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-8 rotate-12 transition-transform hover:rotate-0 duration-500">
              <BookOpen className="w-10 h-10 text-primary" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground mb-6 leading-tight">
              Insights &amp; Success Stories
            </h1>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Expert clinical guidance, facility walkthroughs, and inspiring stories of recovery from West Bengal&apos;s trusted rehabilitation centre.
            </p>
          </m.div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="bg-background pt-10 pb-2">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Article categories">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {filteredArticles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Articles;
