import { services } from "../data/services";

function Services() {
  return (
    <section id="services" className="py-14 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2
          className="text-3xl sm:text-4xl font-bold text-center text-blue-900 mb-4"
          data-aos="fade-up"
        >
          Nos Services
        </h2>

        <p
          className="text-center text-gray-600 max-w-3xl mx-auto mb-10 sm:mb-14"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          NSK Group met à votre disposition une large gamme de services
          professionnels adaptés aux besoins des entreprises et des particuliers.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 sm:p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
              data-aos="zoom-in"
              data-aos-delay={(index % 3) * 100}
            >
              <div className="text-blue-900 mb-4 sm:mb-5">{service.icon}</div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-7">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
