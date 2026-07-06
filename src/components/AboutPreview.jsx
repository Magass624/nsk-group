import { Link } from "react-router-dom";

function AboutPreview() {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div
          className="w-full h-full min-h-[240px] sm:min-h-[320px] rounded-xl overflow-hidden bg-gray-100"
          data-aos="fade-right"
        >
          <img
            src="/images/about-nsk-group.jpg"
            alt="Équipe et activités de NSK Group"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextSibling.style.display = "flex";
            }}
          />
          <div className="w-full h-full items-center justify-center text-gray-500 hidden">
            Image / Illustration NSK Group
          </div>
        </div>

        <div className="text-center lg:text-left" data-aos="fade-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-5">
            À propos de NSK Group
          </h2>
          <p className="text-gray-600 leading-7 sm:leading-8 mb-8">
            NSK Group est une entreprise dynamique spécialisée dans plusieurs
            domaines stratégiques : transport, construction, commerce,
            immobilier, agrobusiness, formation professionnelle et transit
            import-export.
          </p>
          <Link
            to="/a-propos"
            className="inline-block bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
          >
            En savoir plus
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
