import { useEffect, useRef, useState } from "react";

// Faixa central do viewport: a seção que cruza essa faixa é a "ativa".
const BAND = "-40% 0px -55% 0px";

/**
 * Um único IntersectionObserver para todas as seções:
 * - devolve a seção ativa (scroll-spy do header);
 * - chama `onFirstView` uma vez por seção por pageload (analytics).
 */
export function useSectionObserver(
  ids: readonly string[],
  onFirstView?: (id: string) => void,
): string | null {
  const [active, setActive] = useState<string | null>(null);
  const callbackRef = useRef(onFirstView);

  useEffect(() => {
    callbackRef.current = onFirstView;
  }, [onFirstView]);

  const key = ids.join(",");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          setActive(id);
          if (!seen.has(id)) {
            seen.add(id);
            callbackRef.current?.(id);
          }
        }
      },
      { rootMargin: BAND, threshold: 0 },
    );

    for (const id of key.split(",")) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [key]);

  return active;
}
