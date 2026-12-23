
import { useEffect, useState } from "react";

export function useSmartHeader(threshold = 100) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const difference = currentScrollY - previousScrollY;

        if (currentScrollY <= threshold) {
          setVisible(true);
        } else if (difference > 5) {
          // Descendo: esconde
          setVisible(false);
        } else if (difference < -5) {
          // Subindo: mostra
          setVisible(true);
        }

        previousScrollY = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);

  return visible;
}
