import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag, Share2, Check, Phone, ChevronRight } from "lucide-react";
import { PageLayout } from "@/components/layout";
import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { AppointmentModal } from "@/components/AppointmentModal";
import { OPD_BOOKING_URL } from "@/lib/constants";
import { useEffect, useMemo, useState } from "react";

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const article = articles.find((a) => a.slug === slug);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const byNewest = (a: (typeof articles)[number], b: (typeof articles)[number]) =>
      (Date.parse(`${b.date} UTC`) || 0) - (Date.parse(`${a.date} UTC`) || 0);
    const sameCategory = articles
      .filter((a) => a.slug !== article.slug && a.category === article.category)
      .sort(byNewest);
    const others = articles
      .filter((a) => a.slug !== article.slug && a.category !== article.category)
      .sort(byNewest);
    return [...sameCategory, ...others].slice(0, 3);
  }, [article]);

  if (!article) {
    return (
      <PageLayout
        seoProps={{
          title: "Article Not Found | ASCEND Kolkata",
          description: "The requested article could not be found on ASCEND Rehabilitation Centre Kolkata.",
          noindex: true,
        }}
      >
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

  // Build Article JSON-LD Schema with UTC-safe ISO 8601 date and absolute image URL
  const parsedDate = Date.parse(`${article.date} UTC`);
  const isoDate = Number.isNaN(parsedDate)
    ? "2026-04-22"
    : new Date(parsedDate).toISOString().split("T")[0];
  const wordCount = article.content
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const isOpdArticle =
    article.slug === "psychological-psychiatric-opd-kolkata-salt-lake-guide";
  const absoluteArticleImage = article.image.startsWith("http")
    ? article.image
    : `https://ascendindia.org.in${article.image.startsWith("/") ? "" : "/"}${article.image}`;
  const articleUrl = `https://ascendindia.org.in/articles/${article.slug}`;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: article.title,
          text: article.excerpt,
          url: articleUrl,
        });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(articleUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // User cancelled native share sheet or clipboard unavailable
    }
  };

  // Delegate internal route clicks inside article HTML to React Router
  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (href && href.startsWith("/")) {
      e.preventDefault();
      navigate(href);
    }
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.excerpt || article.title,
    "image": absoluteArticleImage,
    "author": {
      "@type": "Person",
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
    "wordCount": wordCount,
    "timeRequired": `PT${article.readTime}M`,
    "articleSection": article.category,
    "keywords": article.keywords,
    "inLanguage": "en-IN",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  return (
    <PageLayout
      floatingPhoneNumber={isOpdArticle ? "+917980378158" : undefined}
      floatingWhatsappMessage={
        isOpdArticle
          ? "Hello, I would like to book an OPD consultation at ASCEND Kolkata."
          : undefined
      }
      seoProps={{
        title: article.title,
        description: article.excerpt || `${article.title} - Read recovery insights from ASCEND Rehabilitation Centre in Kolkata.`,
        keywords: article.keywords,
        canonical: articleUrl,
        ogImage: absoluteArticleImage,
        ogImageAlt: article.title,
        ogImageWidth: article.ogImageWidth,
        ogImageHeight: article.ogImageHeight,
        ogType: "article",
        articleMeta: {
          publishedTime: `${isoDate}T00:00:00+05:30`,
          modifiedTime: `${isoDate}T00:00:00+05:30`,
          author: article.author,
          section: article.category,
          tags: article.tags,
        },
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
            <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-muted-foreground mb-4"
              >
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                <Link to="/articles" className="hover:text-primary transition-colors">
                  Articles
                </Link>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                <span className="text-foreground font-medium">{article.category}</span>
              </nav>

              <Link to="/articles" className="inline-flex items-center gap-2 text-primary font-medium mb-8 group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Back to Articles
              </Link>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  {article.category}
                </span>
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
                    <img
                      src={article.authorAvatar}
                      alt={article.author}
                      width="48"
                      height="48"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div>
                    <div className="text-foreground font-semibold">Written by</div>
                    <div className="text-muted-foreground text-sm">{article.author}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 px-3.5 h-10 rounded-full border border-border hover:bg-secondary transition-colors text-xs font-medium text-foreground"
                  aria-label="Share article"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-primary" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <Share2 className="w-4 h-4 text-foreground" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 mb-16 relative z-20">
          <div className="max-w-5xl mx-auto rounded-[2rem] overflow-hidden shadow-2xl aspect-[21/9]">
            <img
              src={article.image}
              alt={article.title}
              width="1200"
              height="514"
              className="w-full h-full object-cover"
              // @ts-expect-error: fetchpriority is not in React 18 types yet
              fetchpriority="high"
              loading="eager"
              decoding="async"
            />
          </div>
        </section>

        {/* Content Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none">
            <div
              onClick={handleContentClick}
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
              {article.tags.map((tag) => (
                <span key={tag} className="text-sm bg-secondary px-4 py-1.5 rounded-full text-foreground">
                  {tag}
                </span>
              ))}
            </div>

            {/* Confidential Consultation CTA */}
            <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-primary text-primary-foreground text-center shadow-glow">
              <h2 className="font-display text-2xl sm:text-3xl mb-3">
                {isOpdArticle
                  ? "Book Your Confidential OPD Consultation in Kolkata"
                  : "Need Confidential Guidance in Kolkata?"}
              </h2>
              <p className="text-primary-foreground/85 text-sm sm:text-base mb-6 max-w-xl mx-auto">
                Residential Rehabilitation is open 24/7 every day. OPD consultations are available Tue – Sun, 11:00 AM – 8:00 PM (Monday Closed).
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {isOpdArticle ? (
                  <>
                    <a
                      href={OPD_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary-foreground text-primary rounded-full font-semibold hover:scale-105 transition-all"
                    >
                      Book OPD Consultation
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="tel:+917980378158"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-primary-foreground/35 rounded-full font-semibold hover:bg-primary-foreground/10 transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      +91 79803 78158
                    </a>
                  </>
                ) : (
                  <>
                    <AppointmentModal>
                      <button
                        type="button"
                        className="w-full sm:w-auto px-7 py-3.5 bg-primary-foreground text-primary rounded-full font-semibold hover:scale-105 transition-all"
                      >
                        Book a Consultation
                      </button>
                    </AppointmentModal>
                    <a
                      href="tel:+919331868412"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-primary-foreground/35 rounded-full font-semibold hover:bg-primary-foreground/10 transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      +91 93318 68412
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-16 border-t border-border/50">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-8 text-center">
                More Insights from ASCEND
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedArticles.map((related, idx) => (
                  <ArticleCard key={related.id} article={related} index={idx} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </PageLayout>
  );
};

export default ArticleDetail;
