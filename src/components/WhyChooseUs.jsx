// Icônes SVG inline (aucune dépendance externe requise)
const Rocket = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={28} height={28} {...props}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
    <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);
const Globe = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={28} height={28} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
  </svg>
);
const Bulb = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={28} height={28} {...props}>
    <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z" />
  </svg>
);

const reasons = [
  {
    icon: Rocket,
    title: "Professionnalisme",
    text: "Nous travaillons avec sérieux, rigueur et engagement sur chaque projet.",
  },
  {
    icon: Globe,
    title: "Vision internationale",
    text: "Nous accompagnons des projets locaux et internationaux.",
  },
  {
    icon: Bulb,
    title: "Innovation",
    text: "Nous utilisons des solutions modernes et adaptées aux besoins actuels.",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 bg-white text-center">
      <h2
        className="text-3xl sm:text-4xl font-bold text-blue-900 mb-10 sm:mb-12"
        data-aos="fade-up"
      >
        Pourquoi choisir NSK Group ?
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
        {reasons.map(({ icon: Icon, title, text }, index) => (
          <div
            key={title}
            className="bg-gray-50 p-6 sm:p-8 rounded-xl hover:shadow-md transition"
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className="flex justify-center mb-4 text-blue-900">
              <Icon />
            </div>
            <h3 className="text-xl font-bold mb-2 text-blue-900">{title}</h3>
            <p className="text-gray-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
