import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar, User } from "lucide-react";
import { Article } from "@/data/articles";

interface ArticleCardProps {
  article: Article;
  index: number;
}

export const ArticleCard = ({ article, index }: ArticleCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link 
        to={`/articles/${article.slug}`}
        className="group bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-xl transition-all duration-500 border border-border/50 flex flex-col h-full block cursor-pointer"
      >
        {/* Image Container */}
        <div className="relative aspect-[16/9] overflow-hidden block">
          <motion.img
            src={article.image}
            alt={`${article.title} - Best Rehabilitation Centre Kolkata`}
            width="600"
            height="338"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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

        <h3 className="font-display text-xl sm:text-2xl text-foreground mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
          {article.title}
        </h3>

        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6 line-clamp-3">
          {article.excerpt}
        </p>

        <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-3 h-3 text-primary" />
            </div>
            <span className="font-medium">{article.author}</span>
          </div>

          <div
            className="inline-flex items-center gap-2 text-primary font-bold text-sm"
          >
            Read More
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </div>
      </Link>
    </motion.div>
  );
};
