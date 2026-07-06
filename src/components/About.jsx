// Icônes SVG inline (aucune dépendance externe requise)
const Bulb = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={22} height={22} {...props}>
    <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z" />
  </svg>
);
const Shield = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={22} height={22} {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
  </svg>
);
const Star = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={22} height={22} {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const Heart = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={22} height={22} {...props}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
  </svg>
);

const values = [
  { icon: Bulb, title: "Innovation", text: "Solutions modernes et efficaces" },
  { icon: Shield, title: "Fiabilité", text: "Services de qualité garantie" },
  { icon: Star, title: "Expertise", text: "Équipe expérimentée" },
  { icon: Heart, title: "Engagement", text: "Satisfaction client prioritaire" },
];

function About() {
  return (
    <section id="about" className="py-14 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
        {/* Image / Illustration */}
        <div
          className="w-full h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[420px] rounded-xl overflow-hidden bg-gray-100"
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

        {/* Texte */}
        <div data-aos="fade-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4 sm:mb-6 text-center lg:text-left">
            À propos de NSK Group
          </h2>

          <p className="text-gray-600 leading-7 sm:leading-8 mb-5 sm:mb-6 text-center lg:text-left">
            NSK Group est une entreprise dynamique spécialisée dans plusieurs domaines stratégiques
            tels que le transport, la construction, le commerce, l'immobilier, l'agrobusiness,
            la formation professionnelle et le transit import-export.
          </p>

          <p className="text-gray-600 leading-7 sm:leading-8 mb-6 sm:mb-8 text-center lg:text-left">
            Notre mission est de proposer des solutions fiables, innovantes et adaptées aux besoins
            de nos clients afin de contribuer au développement économique et social.
          </p>

          {/* Points forts */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {values.map(({ icon: Icon, title, text }, index) => (
              <div
                key={title}
                className="bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="flex items-center gap-2 mb-1 text-blue-900">
                  <Icon />
                  <h3 className="font-bold">{title}</h3>
                </div>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
