export const PAROISSES_DATA = {
  "saint-augustin": {
  name: "Saint-Augustin",
  image: "https://www.sarmentsforestois.be/wp-content/uploads/2013/12/sa3-e1407097405864-1024x500.jpg", // Utilise ton image ici
  address: "Place de l'Altitude Cent – 1190 Forest",
  transports: [
    { type: "T", line: "18", stop: "Altitude Cent" },
    { type: "B", line: "48", stop: "Altitude Cent" },
    { type: "B", line: "37", stop: "Molière" },
    { type: "B", line: "54", stop: "Tournoi" }
  ],
  celebrations: [
    { day: "Dimanche", time: "10h00", info: "Messe dominicale" },
    { day: "Mercredi", time: "18h00", info: "Écoute et pardon, messe et adoration" },
    { day: "1er Vendredi", time: "16h-18h", info: "Adoration eucharistique" }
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
    image: "https://www.sarmentsforestois.be/wp-content/uploads/2013/12/sd1.jpg", // Placeholder église classique
    address: "Chaussée de Bruxelles, 26 – 1190 Forest",
    transports: [
      { type: "T", line: "82", stop: "Saint-Denis" },
      { type: "B", line: "50", stop: "Saint-Denis" },
      { type: "B", line: "54", stop: "Saint-Denis" },
      { type: "B", line: "74", stop: "Saint-Denis" }
    ],
    celebrations: [
      { day: "Dimanche", time: "11h30", info: "Messe dominicale" },
      { day: "Vendredi", time: "16h00", info: "Chapelet avec la Légion de Marie, suivi de la prière de Montligeon (âmes du purgatoire)" },
      { day: "Vendredi", time: "17h — 18h", info: "Écoute et pardon" },
      { day: "Vendredi", time: "18h00", info: "Messe suivie de l'adoration" },
      { day: "Samedi", time: "09h-10h", info: "Prière mariale et Adoration" },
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
      { label: "Wikipedia : Église Saint-Denis", url: "https://fr.wikipedia.org/wiki/Église_Saint-Denis_de_Forest" },
      { label: "Visite brève (Feuillet PDF)", url: "#" }
    ],
    history: {
      title: "Présentation de l'église",
      content: `L'église Saint-Denis est un témoin précieux de l'histoire de Forest : sa construction remonte à la fin du 13e siècle.

      Ancienne église abbatiale, elle participe activement à la vie culturelle de la commune, notamment à travers ses concerts d'orgue renommés.
      
      Chaque année, elle ouvre ses portes lors des Journées des Églises Ouvertes pour faire découvrir ses trésors architecturaux et son ambiance recueillie.`
    }
  },
  "saint-pie-x": {
    name: "Saint-Pie X",
    image: "https://www.sarmentsforestois.be/wp-content/uploads/2013/12/spx1.jpg", 
    address: "Rue Roosendael, 121 – 1190 Forest",
    transports: [
      { type: "T", line: "18", stop: "Roosendael" },
      { type: "B", line: "48", stop: "Forestoise" },
      { type: "P", line: "Parking", stop: "Gratuit pendant le culte" }
    ],
    celebrations: [
      { day: "Mardi", time: "17h — 18h", info: "Écoute et pardon" },
      { day: "Mardi", time: "18h00", info: "Messe suivie de l'adoration" },
      { day: "Samedi", time: "18h00", info: "Messe dominicale anticipée" },
      { day: "Dimanche", time: "11h00", info: "Messe dominicale" }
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
      contact_name: "Philippe Decoster",
      phone: "0494 / 279 262",
      email: "sallestpiex@gmail.com",
      description: "Philippe Decoster est le responsable des locations. Disponible par téléphone de 14h à 17h, du lundi au jeudi."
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
    image: "https://www.sarmentsforestois.be/wp-content/uploads/2014/08/smmdd1-e1407406789303.jpg", 
    address: "Rue du Melon, 37 – 1190 Forest",
    transports: [
      { type: "T", line: "82", stop: "Union" },
      { type: "B", line: "48", stop: "Lainé" }
    ],
    celebrations: [
      { day: "Dimanche", time: "11h15", info: "Messe en anglais (English Mass)" },
      { day: "Mercredi", time: "19h30", info: "Messe en anglais (English Mass)" }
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
      title: "Une église cosmopolite",
      content: `L'église Sainte-Marie Mère de Dieu est un véritable carrefour culturel au sein de notre Unité Pastorale. 
      
      Lieu de rassemblement privilégié pour les fidèles d'origine philippine, elle propose des célébrations en anglais qui attirent des fidèles de toute la région bruxelloise. 
      
      Située dans le quartier dynamique de l'Union, elle participe à la diversité spirituelle de Forest à travers un accueil fraternel et une vie communautaire active.`
    }
  },
  "saint-cure-d-ars": {
    name: "Saint-Curé d'Ars",
    image: "https://www.sarmentsforestois.be/wp-content/uploads/2013/12/sca-e1407514331936.jpg", 
    address: "Avenue de Haveskercke, 25 – 1190 Forest",
    transports: [
      { type: "T", line: "82", stop: "Max Waller" },
      { type: "B", line: "50", stop: "Max Waller" }
    ],
    celebrations: [
      { day: "Dimanche", time: "10h30", info: "Messe dominicale" }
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
      title: "Votre église de quartier",
      content: `L'église du Saint-Curé d'Ars est un lieu de prière chaleureux situé au cœur d'un quartier résidentiel de Forest. 
      
      Elle rassemble une communauté fidèle autour de la figure spirituelle de Jean-Marie Vianney. 
      
      Sa situation géographique, parfaitement desservie par les transports à l'arrêt Max Waller, en fait un point de rencontre accessible et vivant pour toute l'Unité Pastorale.`
    }
  }
  // Tu pourras ajouter les 3 autres ici sur le même modèle
};
