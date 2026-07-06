import {
  FaTruck,
  FaBuilding,
  FaIndustry,
  FaHome,
  FaLeaf,
  FaGraduationCap,
  FaGlobeAfrica,
} from "react-icons/fa";

export const services = [
  {
    icon: <FaTruck size={40} />,
    title: "Logistique & Transport",
    description: "Transport national et international de marchandises.",
  },
  {
    icon: <FaBuilding size={40} />,
    title: "Aménagement & Construction",
    description: "Construction, rénovation et aménagement d'infrastructures.",
  },
  {
    icon: <FaIndustry size={40} />,
    title: "Commerce & Industrie",
    description: "Distribution, négoce et accompagnement industriel.",
  },
  {
    icon: <FaHome size={40} />,
    title: "Immobilier",
    description: "Vente, location, gestion et promotion immobilière.",
  },
  {
    icon: <FaLeaf size={40} />,
    title: "Agrobusiness",
    description:
      "Production, transformation et commercialisation des produits agricoles.",
  },
  {
    icon: <FaGraduationCap size={40} />,
    title: "Formation",
    description:
      "Formations professionnelles adaptées aux besoins des entreprises et des particuliers.",
  },
  {
    icon: <FaGlobeAfrica size={40} />,
    title: "Transit Import-Export",
    description:
      "Dédouanement, transit et accompagnement des opérations internationales.",
  },
];

export default services;
