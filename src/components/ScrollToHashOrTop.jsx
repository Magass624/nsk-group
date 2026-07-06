import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// À chaque changement de page :
// - s'il y a une ancre (#services, #contact...), scrolle vers cette section
// - sinon, remonte en haut de la nouvelle page
function ScrollToHashOrTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Petit délai pour laisser le temps à la page/section de se rendre
      const timeout = setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return () => clearTimeout(timeout);
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname, hash]);

  return null;
}

export default ScrollToHashOrTop;
