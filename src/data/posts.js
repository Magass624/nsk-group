// Données des articles. Remplace / complète avec tes vrais articles.
// "slug" doit être unique et sans espaces/accents : utilisé dans l'URL /actualites/{slug}

const posts = [
  {
    slug: "nouveau-partenariat-logistique-2026",
    title: "NSK Group renforce sa flotte de transport",
    excerpt:
      "Dans le cadre de son développement, NSK Group annonce l'acquisition de nouveaux véhicules pour renforcer ses capacités logistiques.",
    category: "Logistique & Transport",
    date: "2026-06-15",
    image: "/images/blog/transport-flotte.jpg",
    content: [
      "NSK Group poursuit son expansion dans le secteur de la logistique et du transport avec l'acquisition récente de nouveaux véhicules destinés à renforcer sa flotte.",
      "Cette initiative s'inscrit dans une stratégie globale visant à améliorer la qualité de service et à répondre à une demande croissante de nos clients, tant au niveau national qu'international.",
      "Grâce à ces nouveaux moyens, NSK Group est désormais en mesure de proposer des délais de livraison plus courts et une couverture géographique élargie.",
    ],
  },
  {
    slug: "lancement-programme-formation-professionnelle",
    title: "Lancement d'un nouveau programme de formation professionnelle",
    excerpt:
      "NSK Group lance un programme de formation destiné aux jeunes professionnels dans les métiers de la construction et de la logistique.",
    category: "Formation",
    date: "2026-05-28",
    image: "/images/blog/formation-programme.jpg",
    content: [
      "Convaincu que le développement des compétences locales est un levier essentiel de croissance, NSK Group lance un nouveau programme de formation professionnelle.",
      "Ce programme s'adresse en priorité aux jeunes diplômés et professionnels souhaitant se spécialiser dans les métiers de la construction, de la logistique et du commerce.",
      "Les sessions débuteront dans les prochaines semaines dans nos locaux de Mamou. Les personnes intéressées peuvent nous contacter via le site pour plus d'informations.",
    ],
  },
  {
    slug: "extension-activites-agrobusiness",
    title: "Extension des activités agrobusiness de NSK Group",
    excerpt:
      "NSK Group investit dans de nouvelles infrastructures agricoles pour développer sa branche agrobusiness et soutenir l'économie locale.",
    category: "Agrobusiness",
    date: "2026-04-10",
    image: "/images/blog/agrobusiness-extension.jpg",
    content: [
      "Le secteur agrobusiness occupe une place stratégique dans les activités de NSK Group, avec pour ambition de contribuer activement au développement économique local.",
      "De nouveaux investissements ont été réalisés dans des infrastructures de production et de transformation, permettant d'augmenter significativement notre capacité.",
      "Cette extension s'accompagne d'un accompagnement renforcé des producteurs locaux avec qui NSK Group collabore.",
    ],
  },
];

export default posts;
