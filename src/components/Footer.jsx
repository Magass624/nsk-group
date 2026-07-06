import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaLinkedin,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const quickLinks = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/services", label: "Services" },
  { to: "/realisations", label: "Réalisations" },
  { to: "/actualites", label: "Actualités" },
  { to: "/contact", label: "Contact" },
];

const sectors = [
  "Logistique & Transport",
  "Aménagement & Construction",
  "Commerce & Industrie",
  "Immobilier",
  "Agrobusiness",
  "Formation",
  "Transit Import-Export",
];

const socials = [
  { icon: FaFacebook, href: "https://facebook.com", label: "Facebook" },
  { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">NSK Group</h2>
          <p className="text-sm text-gray-300 leading-6 mb-5">
            Entreprise guinéenne spécialisée dans plusieurs domaines
            stratégiques, engagée pour le développement économique et social.
          </p>
          <div className="flex gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Liens rapides</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="hover:text-white transition">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Nos secteurs</h3>
          <ul className="space-y-2 text-sm">
            {sectors.map((sector) => (
              <li key={sector} className="text-gray-300">
                {sector}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0" />
              <span>Conakry, République de Guinée</span>
            </li>
            <li className="flex items-start gap-3">
              <FaPhoneAlt className="mt-1 shrink-0" />
              <span>+224 628 06 41 41</span>
            </li>
            <li className="flex items-start gap-3">
              <FaEnvelope className="mt-1 shrink-0" />
              <span>contact@nskgroup.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-center text-xs sm:text-sm text-gray-400">
          © {year} NSK Group. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
