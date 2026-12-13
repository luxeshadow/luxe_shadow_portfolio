const skills = [
  [
    "cube",
    "Architecture logicielle",
    "Concevoir des systèmes résilients, évolutifs et adaptés aux enjeux de demain.",
  ],
  [
    "users-alt",
    "Leadership technique",
    "Fédérer les équipes et faire avancer les projets dans un cadre agile.",
  ],
  [
    "mobile-notch",
    "Applications mobiles",
    "Créer des applications mobiles multiplateformes avec Flutter.",
  ],
  [
    "api",
    "Développement full-stack",
    "Maîtriser le cycle de développement, de l’interface aux données.",
  ],
  [
    "user-add",
    "Esprit d’équipe",
    "Collaborer, partager les connaissances et construire ensemble.",
  ],
  [
    "search",
    "Référencement naturel",
    "Optimiser la visibilité et les fondations techniques de votre site.",
  ],
  [
    "eye",
    "Attention aux détails",
    "Soigner le code, les interactions et la qualité de chaque interface.",
  ],
  [
    "clock",
    "Gestion du temps",
    "Prioriser les tâches et garder le cap sur les objectifs du projet.",
  ],
];
document.querySelector("#skills").innerHTML = skills
  .map(
    ([i, t, d]) =>
      `<article class="skill"><div class="skill-icon"><i class="fi fi-rr-${i}" aria-hidden="true"></i></div><h3>${t}</h3><p>${d}</p></article>`,
  )
  .join("");
const stacks = [
  [
    "computer",
    "INTERFACE",
    [
      "Vue.js",
      "Nuxt.js",
      "TypeScript",
      "Canva",
      "Tailwind CSS",
      "HTML / CSS / JavaScript",
      "Flutter",
      "Capacitor",
      "Electron.js",
    ],
  ],
  [
    "database",
    "DATA & BACKEND",
    ["PHP / Laravel", "API REST", "MySQL", "PostgreSQL", "UML", "Merise"],
  ],
  [
    "settings",
    "INFRASTRUCTURE & OUTILS",
    [
      "Git",
      "GitHub",
      "Docker",
      "Hébergement mutualisé",
      "Postman",
      "Swagger",
      "Trello",
      "draw.io",
    ],
  ],
];
// Local technology logos supplied for this portfolio.
const techLogos = {
  "draw.io": "drawio-transparent.png",
  UML: "uml-transparent.png",
  TypeScript: "typescript-transparent.png",
  "Hébergement mutualisé": "hebergement-mutualise-transparent.png",
  "Electron.js": "electron.webp",
  "HTML / CSS / JavaScript": "html-css-javascript.png",
  "Nuxt.js": "nuxt-transparent.png",
  Flutter: "flutter-transparent.png",
  "Vue.js": "vue-transparent.png",
  "Tailwind CSS": "tailwind-transparent.png",
  Capacitor: "capacitor-transparent.png",
  "PHP / Laravel": "laravel.webp",
  MySQL: "mysql.png",
  PostgreSQL: "postgresql-transparent.png",
  Swagger: "swagger-transparent.png",
  Postman: "postman-transparent.png",
  Trello: "trello.png",
  Git: "git.png",
};
const techIcons = {
  Merise: "fi-rr-database",
  "Nuxt.js": "fi-rr-mountains",
  TypeScript: "fi-rr-code-simple",
  Canva: "fi-rr-palette",
  "HTML / CSS / JavaScript": "fi-rr-code",
  Flutter: "fi-rr-mobile-notch",
  "Electron.js": "fi-rr-computer",
  "API REST": "fi-rr-exchange",
  Git: "fi-brands-git",
  GitHub: "fi-brands-github",
  Docker: "fi-brands-docker",
  "Hébergement mutualisé": "fi-rr-server",
  Trello: "fi-rr-list-check",
  Postman: "fi-rr-paper-plane",
  Swagger: "fi-rr-document",
};
const technologyIcon = (label) =>
  techLogos[label]
    ? `<img class="tech-logo" src="assets/images/technologies/${techLogos[label]}" alt="" width="28" height="28">`
    : `<i class="fi ${techIcons[label] || "fi-rr-code"} tech-symbol" aria-hidden="true"></i>`;
document.querySelector("#stacks").innerHTML = stacks
  .map(
    ([icon, title, items]) =>
      `<article class="stack"><h3><i class="fi fi-rr-${icon}" aria-hidden="true"></i>${title}</h3>${items.map((label) => `<div class="tech"><span class="tech-icon">${technologyIcon(label)}</span><span>${label}</span></div>`).join("")}</article>`,
  )
  .join("");
const projects = [
  {
    title: "Food Lio",
    tags: ["Menu numérique", "QR code"],
    description:
      "Un menu de restaurant accessible par QR code. Le restaurateur met sa carte à jour sans réimprimer les menus papier et peut présenter chaque plat avec jusqu’à cinq photos.",
    detail:
      "Sur une carte papier, chaque changement de plat peut obliger le restaurant à réimprimer ses menus. La place disponible limite aussi le nombre de photos. Food Lio permet de faire évoluer la carte en ligne tout en gardant le même QR code sur chaque table.",
    paragraphs: [
      {
        title: "Consulter la carte à table",
        text: "Le client scanne le QR code de sa table et consulte le menu à jour sur son téléphone.",
      },
      {
        title: "Mettre la carte à jour sans réimprimer",
        text: "Le restaurateur peut ajouter, modifier ou retirer des plats. Les clients retrouvent la carte mise à jour en scannant le même QR code.",
      },
      {
        title: "Jusqu’à cinq photos par plat",
        text: "Chaque plat peut être illustré par plusieurs photos pour aider les clients à choisir.",
      },
    ],
    image: "assets/images/food-lio-mobile.png",
    imageAlt: "Menu Food Lio sur trois écrans de téléphone",
    gallery: [
      {
        src: "assets/images/food-lio-menu.png",
        alt: "Carte Food Lio sur ordinateur avec les catégories et les photos des plats",
        caption: "Aperçu de la carte sur ordinateur.",
      },
    ],
    url: "https://food-lio.vercel.app/",
    art: 10,
  },
  {
    title: "Peace Life",
    tags: ["Site web", "Entrepreneuriat"],
    description:
      "Formations et livres pour les entrepreneurs et porteurs de projet au Togo.",
    detail:
      "Peace Life réunit le programme PRO TALENT, un catalogue de livres, des guides pratiques et un assistant-conseil en ligne.",
    image: "assets/images/peace-life-accueil.png",
    imageAlt:
      "Accueil de Peace Life avec le programme PRO TALENT et son assistant-conseil",
    url: "https://peacelife.tg/",
    art: 9,
  },
  {
    title: "Quickpick",
    tags: ["Web & Desktop", "Reconnaissance faciale"],
    description:
      "Retrouver ses photos d’événement en quelques instants. Une plateforme web et un logiciel desktop qui simplifient le travail des photographes et permettent aux invités de récupérer leurs souvenirs, même sur place.",
    detail:
      "Lors des mariages, anniversaires ou baptêmes, retrouver ses photos peut demander des heures : attendre le lien du photographe, puis parcourir des centaines d’images. J’ai créé Quickpick pour simplifier ce parcours, aussi bien pour les photographes que pour leurs invités.",
    paragraphs: [
      {
        title: "Un espace de travail pour les photographes",
        text: "Quickpick réunit un site web et un logiciel desktop dans un espace de travail géré et fluide. Connecté et synchronisé avec l’appareil photo du photographe, il transfère, traite et stocke chaque nouvelle photo.",
      },
      {
        title: "Ses photos, sans chercher pendant des heures",
        text: "Grâce à la reconnaissance faciale, les invités retrouvent directement les images sur lesquelles ils apparaissent. Une galerie publique permet également de consulter les autres photos de l’événement.",
      },
      {
        title: "Sur place, le jour même",
        text: "Avec la version desktop, l’invité se présente devant une borne ou un écran tactile installé sur le lieu de l’événement. Il lance une reconnaissance faciale, puis récupère ses photos sur place, par courriel ou selon la méthode d’envoi choisie, pendant ou après l’événement.",
      },
      {
        title: "Pourquoi Quickpick ?",
        text: "Mon objectif : simplifier la gestion et le partage des photos pour les photographes, et permettre aux invités de retrouver leurs souvenirs facilement, sans attendre la création d’un groupe ni fouiller des centaines de clichés.",
      },
    ],
    image: "assets/images/quickpick-bornes.png",
    url: "https://quickpick.photography/",
    art: 4,
  },
  {
    title: "Gestion des ressources — KOFCORPORATION",
    tags: ["Application interne", "Gestion de projets"],
    description:
      "Développée pendant mon stage, cette application centralise les développeurs, leurs compétences et leurs activités. Elle facilite l’assignation des projets et le suivi des tâches.",
    detail:
      "Durant mon stage chez KOFCORPORATION, j’ai développé une application interne de gestion des ressources et d’assignation de projets, conçue pour centraliser l’organisation des équipes et le suivi de leurs activités.",
    paragraphs: [
      {
        title: "Centraliser les ressources",
        text: "La solution regroupe la gestion des développeurs, de leurs compétences et de leurs activités dans un espace de travail commun.",
      },
      {
        title: "Assigner les projets et suivre les tâches",
        text: "L’application intègre l’assignation des projets ainsi que le suivi et le contrôle des tâches, pour donner aux équipes une vue claire de l’avancement du travail.",
      },
      {
        title: "Une alternative interne à Trello",
        text: "La solution a remplacé l’utilisation de Trello au sein de l’équipe afin d’éviter le recours à une offre payante pour ses besoins de gestion.",
      },
      {
        title: "Mieux organiser le travail",
        text: "Cette application a permis d’optimiser l’organisation des équipes et d’améliorer la visibilité sur l’avancement des projets.",
      },
    ],
    image: "assets/images/kofcorporation-dashboard.jpg",
    imageAlt:
      "Tableau de bord de l’application interne KOFCORPORATION : projets, employés et répartition des équipes",
    art: 5,
  },
  {
    title: "CEET Feedback",
    tags: ["Application interne", "Gestion des feedbacks"],
    description:
      "Un module centralisé développé pendant mon stage à la CEET pour collecter, traiter et analyser les retours des agents sur les logiciels internes.",
    detail:
      "Durant mon stage à la CEET, j’ai développé un module complet de gestion des feedbacks internes afin d’optimiser les processus organisationnels et d’améliorer la circulation des informations entre les agents.",
    paragraphs: [
      {
        title: "Des retours dispersés à une information centralisée",
        text: "Les retours des utilisateurs, notamment sur les logiciels utilisés au sein de la CEET, étaient jusqu’alors dispersés et difficiles à exploiter. L’objectif était de les regrouper dans un outil centralisé.",
      },
      {
        title: "Collecter et traiter les feedbacks",
        text: "Le module permet de recueillir les retours des agents et de les organiser pour faciliter leur traitement. L’interface de saisie permet de sélectionner un type de feedback et un module, de décrire le retour et de joindre un fichier.",
      },
      {
        title: "Analyser et suivre les retours",
        text: "Le tableau de bord présente les statistiques, le statut des feedbacks et leur répartition par module afin de faciliter l’analyse et le suivi des demandes.",
      },
      {
        title: "Une interface adaptée au mobile",
        text: "Les agents disposent également d’une interface de saisie adaptée aux écrans mobiles pour partager leurs retours.",
      },
    ],
    image: "assets/images/ceet-feedback-dashboard.jpg",
    imageAlt:
      "Tableau de bord CEET Feedback : statistiques, statut et répartition des retours par module",
    gallery: [
      {
        src: "assets/images/ceet-feedback-mobile.jpg",
        alt: "Interface mobile CEET Feedback : création d’un retour avec module, message et pièce jointe",
        caption: "Saisie d’un feedback depuis un mobile.",
      },
    ],
    art: 6,
  },
  {
    title: "AgriXnet",
    tags: ["AgriTech", "Market & Services"],
    description:
      "Une plateforme qui connecte les acteurs de la chaîne de valeur agricole : producteurs, fournisseurs, prestataires, acheteurs et distributeurs. AgriXnet Market et Services facilitent les échanges et l’accès aux ressources.",
    detail:
      "AgriXnet est une plateforme conçue pour connecter et soutenir chaque maillon de la chaîne de valeur agricole. Elle réunit une place de marché, AgriXnet Market, et un espace de mise en relation avec les prestataires, AgriXnet Services.",
    art: 2,
    url: "https://agrixnets.com/",
    paragraphs: [
      {
        title: "Agriculteurs et éleveurs",
        text: "AgriXnet Market donne de la visibilité aux produits et permet leur vente même avant la récolte. Les producteurs accèdent aux intrants, aliments et équipements nécessaires à leur activité. AgriXnet Services les met en relation avec des techniciens, vétérinaires et prestataires de main-d’œuvre au bon moment.",
      },
      {
        title: "Fournisseurs d’intrants et d’équipements",
        text: "La plateforme offre une vitrine digitale pour présenter les produits aux producteurs, même sans boutique physique. Elle facilite la visibilité, les ventes et l’accès à de nouveaux clients sur le territoire, avec un système de commande et de livraison intégré.",
      },
      {
        title: "Prestataires de services agricoles",
        text: "AgriXnet Services connecte les professionnels aux producteurs et éleveurs qui recherchent leurs compétences : conseil technique, labour, irrigation ou soins vétérinaires. Les prestataires peuvent proposer leurs services en ligne, trouver des missions et développer leur activité.",
      },
      {
        title: "Acheteurs et distributeurs",
        text: "AgriXnet Market donne accès à une large gamme de produits agricoles et d’élevage proposés par des producteurs et éleveurs vérifiés. Les commandes peuvent être réalisées en gros ou au détail, avec un réseau logistique pour la livraison. L’objectif : réduire les intermédiaires et favoriser la transparence et la rentabilité.",
      },
    ],
    image: "assets/images/agrixnet-accueil.png",
    imageAlt:
      "Page d’accueil AgriXnet : la plateforme qui connecte les acteurs du monde agricole",
    gallery: [
      {
        src: "assets/images/agrixnet-market.png",
        alt: "AgriXnet Market : espaces vendeurs et acheteurs",
        caption: "Les espaces vendeurs et acheteurs d’AgriXnet Market.",
      },
    ],
  },
  {
    title: "Application e-commerce",
    tags: ["Vue.js", "Tailwind CSS"],
    description:
      "Une interface de commerce en ligne conçue avec Vue.js et Tailwind CSS pour faciliter la découverte des produits et la navigation.",
    detail:
      "Conception d’une interface utilisateur pour une application e-commerce, avec une expérience adaptée aux différents écrans.",
    art: 1,
  },
  {
    title: "Pharmacie Dambé",
    tags: ["Vue.js & Laravel", "MySQL"],
    description:
      "Une application complète de gestion de pharmacie : stocks, ventes, facturation, utilisateurs et tableau de bord, avec alertes automatiques et génération de rapports.",
    detail:
      "Durant ce contrat pour la Pharmacie Dambé, j’ai conçu et développé une application complète destinée à optimiser et automatiser les opérations clés de l’établissement, de l’analyse des besoins jusqu’à l’accompagnement des équipes.",
    art: 3,
    paragraphs: [
      {
        title: "De l’analyse à l’architecture",
        text: "J’ai conduit l’analyse des besoins et rédigé le cahier des charges, avant de définir l’architecture technique du frontend et du backend. L’interface moderne et responsive a été réalisée avec Vue.js, avec un backend Laravel.",
      },
      {
        title: "Stocks, ventes et facturation",
        text: "L’application intègre les modules de gestion des stocks, des ventes et de facturation. Des notifications automatiques, notamment les alertes de stock faible, facilitent le suivi des opérations.",
      },
      {
        title: "Utilisateurs et pilotage des activités",
        text: "Un système complet gère les comptes, les rôles et l’authentification. Un tableau de bord décisionnel permet de suivre les activités de la pharmacie.",
      },
      {
        title: "Données et rapports",
        text: "L’application s’appuie sur une base de données MySQL sécurisée et génère automatiquement des rapports, dont le journal des ventes et l’état des stocks.",
      },
      {
        title: "Déploiement et accompagnement",
        text: "Après le déploiement sur serveur local, j’ai assuré la formation et l’accompagnement des équipes afin de garantir une prise en main optimale.",
      },
    ],
  },
  {
    title: "Falk Transport",
    tags: ["Site web", "Réservation de voyages"],
    description:
      "Un site de transport qui présente les tarifs et les destinations et propose un formulaire de réservation de voyage en ligne.",
    detail:
      "Falk Transport propose une présentation des services de transport et un parcours de réservation en ligne pour préparer son voyage.",
    paragraphs: [
      {
        title: "Présenter les services et les destinations",
        text: "La page d’accueil met en avant la société de transport et donne accès aux rubriques tarifs, destinations et contact, ainsi qu’à la réservation.",
      },
      {
        title: "Préparer une réservation",
        text: "Le formulaire regroupe les informations du voyageur : nom complet, téléphone, date de départ et bagages. Il permet aussi de renseigner le nombre de voyageurs, les villes de départ et d’arrivée, l’agence et le mode de paiement.",
      },
    ],
    image: "assets/images/falk-transport-accueil.png",
    imageAlt:
      "Page d’accueil Falk Transport et accès à la réservation de voyage",
    gallery: [
      {
        src: "assets/images/falk-transport-reservation.png",
        alt: "Formulaire de réservation Falk Transport : voyageur, trajet, agence et mode de paiement",
        caption: "Le formulaire de réservation de voyage.",
      },
    ],
    art: 7,
  },
];
const browser =
  '<div class="mini-browser" aria-hidden="true"><div class="mini-bar"></div><div class="mini-content"><div><div class="mini-title"></div><div class="mini-title short"></div><div class="mini-lines"></div><div class="mini-lines"></div><div class="mini-button"></div></div><div class="mini-visual">✧</div></div></div>';
document.querySelector("#projects").innerHTML = projects
  .map(
    (p, n) =>
      `<article class="project"><div class="project-art art-${p.art}" ${p.image ? "" : `role="img" aria-label="Illustration provisoire du projet ${p.title}"`}>${p.image ? `<img class="project-image" src="${p.image}" alt="${p.imageAlt || "Bornes tactiles Quickpick pour retrouver ses photos lors d’un événement"}" loading="lazy" >` : p.art === 3 ? '<div class="terminal"><b>~/ gestion</b> — application<br><span>✓</span> Gestion des ressources<br><span>✓</span> Suivi des activités<br><span>✓</span> Tableau de bord</div>' : browser}</div><div class="project-body"><div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div><h3>${p.title}</h3><p>${p.description}</p><button class="button" data-project="${n}">Découvrir le projet <i class="fi fi-rr-arrow-right"></i></button>${p.url ? `<a class="project-site" href="${p.url}" target="_blank" rel="noopener noreferrer">Visiter le site <i class="fi fi-rr-arrow-up-right" aria-hidden="true"></i></a>` : ""}</div></article>`,
  )
  .join("");
const theme = document.querySelector("#theme");
function themeIcon() {
  const dark = document.documentElement.dataset.theme === "dark";
  theme.innerHTML = `<i class="fi fi-rr-${dark ? "sun" : "moon"}"></i>`;
  theme.setAttribute(
    "aria-label",
    dark ? "Activer le thème clair" : "Activer le thème sombre",
  );
  theme.setAttribute("aria-pressed", String(dark));
}
themeIcon();
theme.onclick = () => {
  document.documentElement.dataset.theme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", document.documentElement.dataset.theme);
  } catch {}
  themeIcon();
};
const menu = document.querySelector("#menu"),
  nav = document.querySelector("nav");
menu.onclick = () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
};
document.querySelectorAll("nav a").forEach(
  (a) =>
    (a.onclick = () => {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }),
);
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting)
        document
          .querySelectorAll("nav a")
          .forEach((a) =>
            a.classList.toggle("active", a.hash === "#" + e.target.id),
          );
    }),
  { rootMargin: "-15% 0px -60% 0px" },
);
document
  .querySelectorAll("main section[id]")
  .forEach((s) => observer.observe(s));
const dialog = document.querySelector("#detail"),
  content = document.querySelector("#detail-content");
document.querySelector(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
document.querySelectorAll("[data-project]").forEach(
  (b) =>
    (b.onclick = () => {
      const p = projects[Number(b.dataset.project)];
      dialog.classList.add("project-dialog");
      content.innerHTML = `<div class="eyebrow">PROJET SÉLECTIONNÉ</div><h2>${p.title}</h2>${p.image ? `<img class="detail-project-image" src="${p.image}" alt="${p.imageAlt || "Bornes Quickpick lors d’un événement"}">` : ""}<div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div><p>${p.detail}</p>${(p.paragraphs || []).map((section) => `<h3>${section.title}</h3><p>${section.text}</p>`).join("")}${(p.gallery || []).map((image) => `<figure class="project-gallery-item"><img src="${image.src}" alt="${image.alt}" loading="lazy"><figcaption>${image.caption || ""}</figcaption></figure>`).join("")}${p.url ? `<a class="button primary" href="${p.url}" target="_blank" rel="noopener noreferrer">Visiter ${p.title} <i class="fi fi-rr-arrow-up-right" aria-hidden="true"></i></a>` : ""}${p.image ? "" : '<p class="form-note">Visuel provisoire — capture du projet à remplacer.</p>'}`;
      dialog.showModal();
    }),
);
dialog.addEventListener("close", () =>
  dialog.classList.remove("project-dialog"),
);
// Add your real contact details here. Empty values display an honest setup notice.
const contactDetails = {
  email: "blezanatanael@gmail.com",
  phone: "+12633665142",
  github: "https://github.com/Luxeshadow",
};
document.querySelector("#message-form").onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target),
    subject = data.get("subject"),
    body = `${window.i18next?.language === "en" ? "Hello Kore," : "Bonjour Kore,"}\n\n${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
  if (contactDetails.email) {
    location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return;
  }
  const url = URL.createObjectURL(
      new Blob([`${subject}\n\n${body}`], { type: "text/plain;charset=utf-8" }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = "message-contact.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector("#form-status").textContent =
    "Votre message a été préparé. Vous pourrez l’envoyer une fois les coordonnées ajoutées.";
};
document.querySelectorAll("[data-network]").forEach(
  (button) =>
    (button.onclick = () => {
      const type = button.dataset.network,
        key = type.toLowerCase(),
        value = contactDetails[key];
      if (value) {
        if (key === "email") location.href = "mailto:" + value;
        else if (key === "phone") location.href = "tel:" + value;
        else window.open(value, "_blank", "noopener,noreferrer");
        return;
      }
      content.innerHTML = `<div class="eyebrow">CONTACT</div><h2>${type}</h2><p>Les coordonnées ${type} seront ajoutées prochainement. Vous pouvez déjà préparer votre message avec le formulaire de contact.</p>`;
      dialog.showModal();
    }),
);
document.querySelector("#year").textContent = new Date().getFullYear();

// Experience filters keep all cards available to keyboard and assistive technology.
document.querySelectorAll("[data-experience-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    const filter = button.dataset.experienceFilter;
    document.querySelectorAll("[data-experience-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("selected", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document
      .querySelectorAll("[data-experience]")
      .forEach(
        (card) =>
          (card.hidden =
            filter !== "all" && card.dataset.experience !== filter),
      );
  }),
);
