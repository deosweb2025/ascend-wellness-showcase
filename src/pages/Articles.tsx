import { useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { PageLayout } from "@/components/layout";
import { BookOpen } from "lucide-react";
import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";

const Articles = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageLayout
      seoProps={{
        title: "De-Addiction & Rehabilitation Articles | ASCEND Kolkata",
        description:
          "Read recovery stories and expert insights from ASCEND, the best rehabilitation & de-addiction centre in Kolkata, covering Nesha Mukti Kendra care, 12-Step healing, and peer motivation.",
        keywords:
          "best de-addiction centre in kolkata, best rehab in kolkata, nesha mukti kendra in kolkata, rehab center in kolkata",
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
        {/* Decorative elements */}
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
              Insights & Success Stories
            </h1>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Expert guidance and powerful true stories of recovery. Discover how others have reclaimed their lives and found new purpose.
            </p>
          </m.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
            >
              {articles.map((article, index) => (
                <ArticleCard key={article.id} article={article} index={index} />
              ))}
            </m.div>
          </AnimatePresence>
        </div>
      </section>
    </PageLayout>
  );
};

export default Articles;
