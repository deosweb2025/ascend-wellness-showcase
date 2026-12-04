import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, User, Tag, Share2 } from "lucide-react";
import { PageLayout } from "@/components/layout";
import { articles } from "@/data/articles";
import { useEffect } from "react";
import ArticalLogoPic from "@/assets/articles/ArticalLogoPic.jpeg";

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <PageLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
          <h1 className="font-display text-4xl text-foreground mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-8">The article you are looking for does not exist or has been moved.</p>
          <Link to="/articles" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium transition-all hover:scale-105">
            <ArrowLeft className="w-4 h-4" />
            Back to Articles
          </Link>
        </div>
      </PageLayout>
    );
  }

  // Build Article JSON-LD Schema with ISO 8601 date and absolute image URL
  const parsedDate = Date.parse(article.date);
  const isoDate = Number.isNaN(parsedDate)
    ? "2026-04-22"
    : new Date(parsedDate).toISOString().split("T")[0];
  const absoluteArticleImage = article.image.startsWith("http")
    ? article.image
    : `https://ascendindia.org.in${article.image.startsWith("/") ? "" : "/"}${article.image}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.excerpt || article.title,
    "image": absoluteArticleImage,
    "author": {
      "@type": "Organization",
      "name": article.author,
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://ascendindia.org.in/#organization",
      "name": "ASCEND – Premium Rehabilitation Centre",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ascendindia.org.in/ascend-logo.png",
      },
    },
    "datePublished": isoDate,
    "dateModified": isoDate,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://ascendindia.org.in/articles/${article.slug}`,
    },
  };

  return (
    <PageLayout
      seoProps={{
        title: article.title,
        description: article.excerpt || `${article.title} - Read recovery insights from ASCEND Rehabilitation Centre in Kolkata.`,
        keywords: "best rehabilitation centre in kolkata, best de-addiction centre in kolkata, nesha mukti kendra in kolkata, rehab center in kolkata",
        canonical: `https://ascendindia.org.in/articles/${article.slug}`,
        ogImage: absoluteArticleImage,
        ogType: "article",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="pb-24">
        {/* Article Hero */}
        <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 bg-secondary/30 overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <Link to="/articles" className="inline-flex items-center gap-2 text-primary font-medium mb-8 group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Back to Articles
              </Link>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="text-muted-foreground flex items-center gap-1.5 text-sm">
                  <Clock className="w-4 h-4" />
                  {article.readTime} min read
                </span>
                <span className="text-muted-foreground flex items-center gap-1.5 text-sm">
                  <Calendar className="w-4 h-4" />
                  {article.date}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight mb-8">
                {article.title}
              </h1>

              <div className="flex items-center justify-between py-6 border-y border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 overflow-hidden">
                    <img src={ArticalLogoPic} alt={article.author} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                  </div>
                  <div>
                    <div className="text-foreground font-semibold">Written by</div>
                    <div className="text-muted-foreground text-sm">{article.author}</div>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors" aria-label="Share article">
                  <Share2 className="w-4 h-4 text-foreground" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 mb-16 relative z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-5xl mx-auto rounded-[2rem] overflow-hidden shadow-2xl aspect-[21/9]"
          >
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-full h-full object-cover"
              // @ts-expect-error: fetchpriority is not in React 18 types yet
              fetchpriority="high"
              loading="eager"
            />
          </motion.div>
        </section>

        {/* Content Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-3xl mx-auto"
          >
            <div 
              className="prose prose-lg prose-primary max-w-none 
                prose-headings:font-display prose-headings:text-foreground
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-blockquote:border-l-primary prose-blockquote:bg-secondary/30 prose-blockquote:p-6 prose-blockquote:rounded-r-2xl prose-blockquote:not-italic prose-blockquote:text-xl prose-blockquote:text-foreground
                prose-strong:text-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Related Topics/Tags */}
            <div className="mt-16 pt-12 border-t border-border/50 flex flex-wrap gap-3">
              <span className="text-foreground font-semibold mr-2 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Tags: 
              </span>
              {["Recovery", "Mental Health", "Wellness", "Success Stories"].map(tag => (
                <span key={tag} className="text-sm bg-secondary px-4 py-1.5 rounded-full text-foreground hover:bg-primary/10 transition-colors cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </section>
      </article>
    </PageLayout>
  );
};

export default ArticleDetail;
