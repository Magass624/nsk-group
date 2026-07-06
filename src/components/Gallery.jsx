import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import FallbackImage from "./FallbackImage";
import { categories, projects } from "../data/gallery";

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [selected, setSelected] = useState(null);

  const filtered =
    activeCategory === "Tous"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section id="gallery" className="py-14 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-3xl sm:text-4xl font-bold text-center text-blue-900 mb-4"
          data-aos="fade-up"
        >
          Nos Réalisations
        </h2>

        <p
          className="text-center text-gray-600 max-w-3xl mx-auto mb-8 sm:mb-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Un aperçu de nos projets et interventions à travers nos différents
          domaines d'activité.
        </p>

        {/* Filtres */}
        <div
          className="flex sm:flex-wrap sm:justify-center gap-3 mb-10 sm:mb-12 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-blue-900 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, index) => (
            <div
              key={project.id}
              onClick={() => setSelected(project)}
              className="group relative h-64 rounded-xl overflow-hidden shadow-md cursor-pointer"
              data-aos="zoom-in"
              data-aos-delay={(index % 3) * 100}
            >
              <FallbackImage
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/60 transition duration-300 flex items-end">
                <div className="p-4 opacity-0 group-hover:opacity-100 transition duration-300 translate-y-2 group-hover:translate-y-0">
                  <p className="text-white font-semibold">{project.title}</p>
                  <p className="text-gray-200 text-sm">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center px-4 sm:px-6"
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            aria-label="Fermer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white text-2xl hover:text-gray-300"
          >
            <FaTimes />
          </button>

          <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="rounded-xl overflow-hidden max-h-[75vh] bg-gray-100">
              <FallbackImage
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-white text-center mt-4">
              <p className="text-lg font-semibold">{selected.title}</p>
              <p className="text-gray-300 text-sm">{selected.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
