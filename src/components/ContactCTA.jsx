import { Link } from "react-router-dom";

function ContactCTA() {
  return (
    <section
      className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-center"
      data-aos="fade-up"
    >
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Un projet à réaliser ?
        </h2>
        <p className="text-gray-200 mb-8">
          Contactez-nous dès aujourd'hui, notre équipe est disponible pour
          répondre à vos besoins.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Nous contacter
        </Link>
      </div>
    </section>
  );
}

export default ContactCTA;
