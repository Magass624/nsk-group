import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

// Icônes SVG inline (aucune dépendance externe requise)
const MapPin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20} {...props}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const Phone = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20} {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);
const Mail = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20} {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const Clock = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20} {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // null | "success" | "error"
  const [errors, setErrors] = useState({});

  const validate = () => {
    const data = new FormData(form.current);
    const newErrors = {};
    const name = data.get("name")?.trim();
    const email = data.get("email")?.trim();
    const message = data.get("message")?.trim();

    if (!name) newErrors.name = "Le nom est requis";
    if (!email) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Format d'email invalide";
    }
    if (!message) {
      newErrors.message = "Le message est requis";
    } else if (message.length < 10) {
      newErrors.message = "Le message doit contenir au moins 10 caractères";
    }
    return newErrors;
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    setStatus(null);

    emailjs
      .sendForm(
        "service_05agl77",
        "template_839ykmb",
        form.current,
        "rDys9Lbcy9KHAnIJb"
      )
      .then(
        () => {
          setStatus("success");
          form.current.reset();
          setLoading(false);
        },
        (error) => {
          setStatus("error");
          console.log(error);
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="bg-gray-100 py-14 sm:py-20 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-12">
        {/* Infos */}
        <div data-aos="fade-right">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
            Contactez NSK Group
          </h2>

          <p className="text-gray-600 mb-10">
            Nous sommes disponibles pour répondre à vos besoins et vos projets.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-900 text-white p-3 rounded-lg shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Adresse</p>
                <p className="text-gray-600">Conakry, République de Guinée</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-900 text-white p-3 rounded-lg shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Téléphone</p>
                <p className="text-gray-600">+224 628 06 41 41</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-900 text-white p-3 rounded-lg shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Email</p>
                <p className="text-gray-600">contact@nskgroup.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-900 text-white p-3 rounded-lg shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Disponibilité</p>
                <p className="text-gray-600">Lundi - Vendredi, 8h - 18h</p>
              </div>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div
          className="bg-white p-6 sm:p-8 rounded-xl shadow-lg"
          data-aos="fade-left"
          data-aos-delay="150"
        >
          <form ref={form} onSubmit={sendEmail} className="space-y-6" noValidate>
            <input type="hidden" name="title" value="Nouveau message du site NSK Group" />
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-blue-900 mb-1"
              >
                Votre nom
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Votre nom"
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.name && (
                <p className="text-red-600 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-blue-900 mb-1"
              >
                Votre email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Votre email"
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-blue-900 mb-1"
              >
                Votre message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Votre message"
                rows="6"
                className={`w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 ${
                  errors.message ? "border-red-500" : "border-gray-300"
                }`}
              ></textarea>
              {errors.message && (
                <p className="text-red-600 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition w-full disabled:opacity-50"
            >
              {loading ? "Envoi en cours..." : "Envoyer le message"}
            </button>

            {status === "success" && (
              <p className="text-green-700 bg-green-50 p-3 rounded-lg text-sm">
                Votre message a bien été envoyé. Merci !
              </p>
            )}
            {status === "error" && (
              <p className="text-red-700 bg-red-50 p-3 rounded-lg text-sm">
                Une erreur est survenue. Veuillez réessayer.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
