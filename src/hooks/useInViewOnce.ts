import { useEffect, useRef, useState } from "react";

interface UseInViewOnceOptions {
  rootMargin?: string;
  threshold?: number;
  once?: boolean;
}

/**
 * Lightweight IntersectionObserver hook replacing framer-motion's useInView.
 * Defaults to visible when IntersectionObserver is unavailable (SSR/crawlers/older browsers).
 */
export function useInViewOnce<T extends HTMLElement = HTMLDivElement>({
  rootMargin = "0px",
  threshold = 0,
  once = true,
}: UseInViewOnceOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(
    () => typeof window === "undefined" || typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (isInView && once) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (once) {
              observer.disconnect();
            }
            break;
          } else if (!once) {
            setIsInView(false);
          }
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isInView, once, rootMargin, threshold]);

  return { ref, isInView };
}
