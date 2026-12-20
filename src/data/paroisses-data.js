export const PAROISSES_DATA = {
  "saint-augustin": {
  name: "Saint-Augustin",
  coordinates: [50.816656, 4.336758],
  image: "/paroisses/saint-augustin.jpg",
  photo: {
    credit: "yellow book", focus: "50% 10%",
    source: "https://commons.wikimedia.org/wiki/File:Saintt_Augustine%27s_Church.jpg",
    licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  address: "Place de l'Altitude Cent – 1190 Forest",
  transports: [
    { type: "T", line: "18", stop: "Altitude Cent" },
    { type: "B", line: "48", stop: "Altitude Cent" },
    { type: "B", line: "37", stop: "Molière" },
    { type: "B", line: "54", stop: "Tournoi" }
  ],
  celebrations: [
    { type: "sunday", day: "Dimanche", time: "10h00", info: "Messe dominicale" },
    { day: "Mercredi", time: "17h — 19h", info: "Écoute et pardon" },
    { type: "weekday", day: "Mercredi", time: "18h00", info: "Messe suivie de l’adoration" },
    { day: "Mercredi", time: "18h30 — 19h", info: "Adoration eucharistique" },
    { day: "1er vendredi du mois", time: "16h — 18h", info: "Adoration eucharistique" }
  ],
  ouvertures: [
    { day: "Mercredi", time: "12h — 19h" },
    { day: "Vendredi", time: "16h — 19h" },
    { day: "Dimanche", time: "09h — 12h" }
  ],
  panorama: {
    title: "Activités culturelles & Panorama",
    email: "fesa@proximus.be",
    description: "L’église Saint Augustin est célèbre pour son panorama exceptionnel. L'accès accompagné est possible.",
    note: "Pendant la mauvaise saison, visites privées pour groupes uniquement. L'agenda peut être perturbé par les travaux de rénovation."
  },
  visites: {
    title: "Visites de l’église et accès au panorama",
    email: "st.augustin.1190@proximus.be",
    description: "En 2026, l’église ouvre à l’occasion des Journées Églises Ouvertes, de la Brocante GESTU et du Weekend du Patrimoine. Un accès accompagné au panorama est proposé, avec des départs chaque heure et des groupes de 15 personnes maximum.",
    poster: "/ecsa-affiche-visites-2026.png",
    posterAlt: "Affiche des visites 2026 de l’église Saint-Augustin",
    pdf: "/ecsa-affiche-visites-2026.pdf"
  },
  presentation_links: [
    { label: "Équipe relais locale de Saint-Augustin", url: "/divers/equipe-relais-locale#saint-augustin" },
    { label: "Inventaire du patrimoine (Heritage)", url: "https://heritage.brussels/fr/objects/1000000" },
    { label: "Fiche Wikipedia", url: "https://fr.wikipedia.org/wiki/Église_Saint-Augustin_de_Forest" }
  ],
  history: {
    title: "(Re)Lifting de Saint-Augustin",
    content: `Rénovée en 1997, notre église Saint-Augustin ne pourra se passer d’un nouveau lifting. 
    
    Depuis 2017, le conseil de fabrique s'inquiète des dégradations des façades causant des infiltrations. Construite entre 1933 et 1935, classée en 1988, elle a déjà subi une rénovation lourde en 1996 grâce à l'Union Européenne.
    
    Aujourd'hui, la commune de Forest assure la maîtrise d'ouvrage pour les nouveaux travaux de restauration, soutenue par la Région. Un bureau d'experts a été mandaté pour le diagnostic et le planning des travaux est en cours de finalisation.`
  }
},
"saint-denis": {
    name: "Saint-Denis",
    coordinates: [50.811142, 4.317733],
    image: "/paroisses/saint-denis.jpg",
    photo: {
      credit: "Karmakolle", focus: "60% 48%",
      source: "https://commons.wikimedia.org/wiki/File:Bruzzel40.jpg",
      licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    address: "Chaussée de Bruxelles, 26 – 1190 Forest",
    transports: [
      { type: "T", line: "82", stop: "Saint-Denis" },
      { type: "B", line: "50", stop: "Saint-Denis" },
      { type: "B", line: "54", stop: "Saint-Denis" },
      { type: "B", line: "74", stop: "Saint-Denis" }
    ],
    celebrations: [
      { type: "sunday", day: "Dimanche", time: "11h30", info: "Messe dominicale" },
      { day: "Vendredi", time: "16h00", info: "Chapelet avec la Légion de Marie, suivi de la prière de Montligeon (âmes du purgatoire)" },
      { day: "Vendredi", time: "17h — 18h", info: "Écoute et pardon" },
      { type: "weekday", day: "Vendredi", time: "18h00", info: "Messe suivie de l'adoration" },
      { day: "Vendredi", time: "18h30 — 19h", info: "Adoration eucharistique" },
      { day: "Samedi", time: "09h — 10h", info: "Prière mariale · Adoration sauf en juillet et août" },
      { day: "Samedi", time: "10h — 11h30", info: "Écoute et pardon" }
    ],
    ouvertures: [
      { day: "Célébrations", time: "Ouverte uniquement durant les offices" }
    ],
    feature_card: {
      title: "Musique & Culture",
      description: "Saint-Denis vit au rythme des 'Dimanches musicaux' et des activités de l'association 'Les Amis de l'Orgue'.",
      linkText: "Découvrir le programme musical",
      linkUrl: "https://www.masd1190.be/",
      icon: "music"
    },
    visites: {
      title: "Visites guidées",
      contact_name: "Jean-Marie Lebrun",
      phone: "0475 792 840",
      email: "jm_lebrun@hotmail.com",
      description: "Possibilité de visites pour des groupes sur demande. Saint-Denis participe chaque année aux Journées des Églises Ouvertes."
    },
    presentation_links: [
      { label: "Équipe relais locale de Saint-Denis", url: "/divers/equipe-relais-locale#saint-denis" },
      { label: "Wikipedia : Église Saint-Denis", url: "https://fr.wikipedia.org/wiki/Église_Saint-Denis_de_Forest" },
      { label: "Visite brève (Feuillet PDF)", url: "#" }
    ],
    history: {
      title: "Présentation de l'église",
      content: `L’église Saint-Denis est un témoin précieux de l’histoire de Forest. Ses origines remontent au XIIe siècle, époque où une église paroissiale romane fut construite pour les habitants, parallèlement à l’abbaye bénédictine voisine. Agrandie et partiellement reconstruite au XIIIe siècle dans un style gothique naissant, elle a traversé les siècles en tant qu’église paroissiale. Aujourd’hui, elle participe activement à la vie culturelle de la commune, notamment à travers ses concerts d’orgue renommés. Chaque année, elle ouvre ses portes lors des Journées des Églises Ouvertes pour faire découvrir ses richesses architecturales et son ambiance recueillie.`,
      sourceLabel: "Wikipédia — Église Saint-Denis de Forest",
      sourceUrl: "https://fr.wikipedia.org/wiki/Église_Saint-Denis_de_Forest"
    }
  },
  "saint-pie-x": {
    name: "Saint-Pie X",
    coordinates: [50.808283, 4.332714],
    image: "/paroisses/saint-pie-x.jpg",
    photo: {
      credit: "Karmakolle", focus: "55% 52%",
      source: "https://commons.wikimedia.org/wiki/File:Brumonu_42.jpg",
      licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    address: "Rue Roosendael, 121 – 1190 Forest",
    transports: [
      { type: "T", line: "18", stop: "Roosendael" },
      { type: "B", line: "48", stop: "Forestoise" },
      { type: "P", line: "Parking", stop: "Gratuit pendant le culte" }
    ],
    celebrations: [
      { day: "Mardi", time: "17h — 18h", info: "Écoute et pardon" },
      { type: "weekday", day: "Mardi", time: "18h00", info: "Messe suivie de l'adoration" },
      { day: "Mardi", time: "18h30 — 19h", info: "Adoration eucharistique" },
      { type: "sunday", day: "Samedi", time: "17h00", outsideWinter: "18h00", info: "Messe dominicale anticipée" },
      { type: "sunday", day: "Dimanche", time: "11h00", info: "Messe dominicale — sauf juillet et août" }
    ],
    ouvertures: [
      { day: "Célébrations", time: "Ouverte uniquement durant les offices" }
    ],
    feature_card: {
      title: "Salle Paroissiale",
      description: "L'unité pastorale dispose d'une salle pour vos événements et rencontres communautaires.",
      linkText: "Détails et réservations",
      linkUrl: "/divers/location-salle", // On pourra lier la page des salles plus tard
      icon: "home"
    },
    visites: {
      title: "Réservation de la salle paroissiale",
      contact_name: "Philippe de Coster",
      phone: "0494 / 279 262",
      email: "philippedecoster@gmail.com",
      description: "Philippe de Coster est le responsable des locations. Disponible par téléphone de 14h à 17h, du lundi au jeudi."
    },
    presentation_links: [
      { label: "Reportage BX1 (Patrimoine 2009)", url: "https://bx1.be" },
      { label: "Plan d'accès détaillé", url: "https://google.com/maps" }
    ],
    history: {
      title: "Vie de la paroisse",
      content: `Construite en 1967, l'église Saint-Pie X est un lieu de rassemblement dynamique au cœur du quartier Roosendael.

      Outre les célébrations régulières, elle est connue pour sa facilité d'accès grâce à son parking gratuit pendant le culte et sa salle paroissiale qui accueille de nombreuses activités de l'Unité.

      L'église est partagée avec la communauté protestante ukrainienne, dans un esprit d'accueil et de fraternité entre nos communautés.

      Son architecture moderne offre un cadre de prière lumineux et spacieux.`
    }
  },
  "sainte-marie-mere-de-dieu": {
    name: "Sainte-Marie Mère de Dieu",
    coordinates: [50.820183, 4.329069],
    image: "/paroisses/sainte-marie-mere-de-dieu.jpg",
    photo: {
      credit: "Karmakolle", focus: "50% 18%",
      source: "https://commons.wikimedia.org/wiki/File:Kerk_Sinte_Maria_Moeder_Gods%2C_Meloenstraat.jpg",
      licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    address: "Rue du Melon, 37 – 1190 Forest",
    transports: [
      { type: "T", line: "82", stop: "Union" },
      { type: "B", line: "48", stop: "Lainé" }
    ],
    celebrations: [
      { type: "sunday", day: "Dimanche", time: "11h15", info: "Messe en anglais (English Mass)" },
      { type: "weekday", day: "Mercredi", time: "19h30", info: "Messe en anglais (English Mass)" }
    ],
    ouvertures: [
      { day: "Célébrations", time: "Ouverte uniquement durant les offices" }
    ],
    feature_card: {
      title: "Philippine Community",
      description: "Depuis 2016, l'église est le foyer de la communauté philippine de Bruxelles. Un accueil chaleureux et des célébrations vivantes vous attendent.",
      linkText: "Suivre sur Facebook",
      linkUrl: "https://www.facebook.com", 
      icon: "users"
    },
    presentation_links: [
      { label: "Facebook : Communauté Philippine", url: "https://www.facebook.com" },

    ],
    history: {
      title: "Présentation de l'église",
      content: `L’église Sainte-Marie Mère de Dieu est un témoin précieux de l’histoire plus récente de Forest. Construite en 1948 par l’architecte Jo de Bouver dans un style Art déco affirmé, elle se distingue par son élévation en briques klinkaert rehaussées de pierre bleue et blanche, ses baies en ogive et son avant-corps à façade-pignon couronné d’une statue de la Vierge à l’Enfant. Édifiée au lendemain de la Seconde Guerre mondiale pour répondre aux besoins d’un quartier en pleine expansion, elle incarne l’architecture religieuse moderne de l’époque. Aujourd’hui, elle participe activement à la vie culturelle et spirituelle de la commune, notamment en accueillant la communauté catholique philippine depuis 2016. Chaque année, elle ouvre ses portes lors des Journées des Églises Ouvertes pour faire découvrir son architecture élégante et son ambiance recueillie.`,
      sourceLabel: "Inventaire du patrimoine architectural — Sainte-Marie Mère de Dieu",
      sourceUrl: "https://monument.heritage.brussels/fr/buildings/38864"
    }
  },
  "saint-cure-d-ars": {
    name: "Saint-Curé d'Ars",
    coordinates: [50.805936, 4.320669],
    image: "/paroisses/saint-cure-d-ars.jpg",
    photo: {
      credit: "Paroisse Saint-Curé d’Ars · vers 1960", focus: "50% 62%",
      source: "https://sites.google.com/site/paroissesaintcuredarsforest/acces",
    },
    address: "Avenue de Haveskercke, 25 – 1190 Forest",
    transports: [
      { type: "T", line: "82", stop: "Max Waller" },
      { type: "B", line: "50", stop: "Max Waller" }
    ],
    celebrations: [
      { type: "sunday", day: "Dimanche", time: "10h30", info: "Messe dominicale" }
    ],
    ouvertures: [
      { day: "Célébrations", time: "Ouverte uniquement durant les offices" }
    ],
    feature_card: {
      title: "Espace Paroissial Dédié",
      description: "La communauté du Saint-Curé d'Ars dispose de ressources et d'actualités spécifiques sur son portail web propre.",
      linkText: "Visiter le site de la paroisse",
      linkUrl: "https://www.eglisesaintcuredars.be", // Lien à vérifier
      icon: "external"
    },
    presentation_links: [
      { label: "Plan d'accès détaillé", url: "https://google.com/maps" }
    ],
    history: {
      title: "Présentation de l'église",
      content: `L’église Saint-Curé d’Ars est un témoin précieux de l’histoire plus récente de Forest. Édifiée en 1960 dans le quartier en expansion de l’avenue de Haveskercke, elle fait partie d’un complexe paroissial original intégrant église, école et salle communautaire. Conçue comme une église à l’étage supérieur d’un bâtiment fonctionnel, elle a été bâtie pour répondre aux besoins spirituels d’un quartier en pleine croissance après la Seconde Guerre mondiale. Dédiée à saint Jean-Marie Vianney, le saint Curé d’Ars, patron des prêtres, elle incarne l’architecture religieuse sobre et moderne des années 1960. Aujourd’hui, elle participe activement à la vie culturelle et spirituelle de la commune au sein de l’Unité pastorale des Sarments Forestois, en accueillant notamment des célébrations, des activités catéchétiques et des événements communautaires. Chaque année, elle ouvre ses portes lors des Journées des Églises Ouvertes pour faire découvrir son architecture fonctionnelle et son ambiance recueillie.`,
      sourceLabel: "Paroisse Saint-Curé d’Ars — 1960, nouvelle paroisse",
      sourceUrl: "https://sites.google.com/site/paroissesaintcuredarsforest/evenements/1960-nouvelle-paroisse"
    }
  }
  // Tu pourras ajouter les 3 autres ici sur le même modèle
};
