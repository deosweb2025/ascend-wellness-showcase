import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { ArticleSummary } from "@/data/articlesMeta";
import { useInViewOnce } from "@/hooks/useInViewOnce";

interface ArticleCardProps {
  article: ArticleSummary;
  index: number;
}

export const ArticleCard = ({ article, index }: ArticleCardProps) => {
  const { ref, isInView } = useInViewOnce<HTMLDivElement>({ rootMargin: "0px" });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(index * 80, 300)}ms` }}
      className={`transition-all duration-500 ease-out motion-reduce:transition-none ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
    >
      <Link
        to={`/articles/${article.slug}`}
        className="group bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-xl transition-all duration-500 border border-border/50 flex flex-col h-full block cursor-pointer"
      >
        {/* Image Container */}
        <div className="relative aspect-[16/9] overflow-hidden block">
          <img
            src={article.image}
            alt={`${article.title} - Best Rehabilitation Centre Kolkata`}
            width="600"
            height="338"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            // @ts-expect-error: fetchpriority is not in React 18 types yet
            fetchpriority={index === 0 ? "high" : undefined}
            loading={index < 3 ? "eager" : "lazy"}
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-primary text-xs font-semibold shadow-sm">
            {article.category}
          </span>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 flex flex-col flex-1">
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime} min read
            </div>
          </div>

          <h2 className="font-display text-xl sm:text-2xl text-foreground mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
            {article.title}
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6 line-clamp-3">
            {article.excerpt}
          </p>

          <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
              <img
                src={article.authorAvatar}
                alt={article.author}
                width="32"
                height="32"
                className="w-8 h-8 rounded-full object-cover object-top border border-primary/20 flex-shrink-0"
                loading="lazy"
                decoding="async"
              />
              <span className="font-medium text-foreground/85">{article.author}</span>
            </div>

            <div className="inline-flex items-center gap-2 text-primary font-bold text-sm">
              Read More
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};
