import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/services", label: "Services" },
  { to: "/realisations", label: "Réalisations" },
  { to: "/actualites", label: "Actualités" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <h1 className="text-xl sm:text-2xl font-bold text-blue-900">NSK Group</h1>
        </Link>

        {/* Menu Desktop */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="hover:text-blue-700">
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bouton Contact */}
        <Link
          to="/contact"
          className="hidden md:block bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
        >
          Contactez-nous
        </Link>

        {/* Menu mobile icon */}
        <div
          className="md:hidden text-2xl text-blue-900 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4">
          <ul className="flex flex-col gap-4 text-gray-700 font-medium">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-block bg-blue-900 text-white px-4 py-2 rounded-lg mt-2"
              >
                Contactez-nous
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
