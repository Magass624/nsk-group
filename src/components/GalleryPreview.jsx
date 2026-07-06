import { Link } from "react-router-dom";
import FallbackImage from "./FallbackImage";
import { projects } from "../data/gallery";

function GalleryPreview() {
  const preview = projects.slice(0, 3);

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-3xl sm:text-4xl font-bold text-center text-blue-900 mb-4"
          data-aos="fade-up"
        >
          Nos Réalisations
        </h2>
        <p
          className="text-center text-gray-600 max-w-2xl mx-auto mb-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Un aperçu de nos projets à travers nos différents domaines
          d'activité.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {preview.map((project, index) => (
            <Link
              key={project.id}
              to="/realisations"
              className="group relative h-56 rounded-xl overflow-hidden shadow-md block"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <FallbackImage
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/60 transition duration-300 flex items-end">
                <div className="p-4 opacity-0 group-hover:opacity-100 transition duration-300 translate-y-2 group-hover:translate-y-0">
                  <p className="text-white font-semibold">{project.title}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/realisations"
            className="inline-block bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
          >
            Voir toutes nos réalisations
          </Link>
        </div>
      </div>
    </section>
  );
}

export default GalleryPreview;
