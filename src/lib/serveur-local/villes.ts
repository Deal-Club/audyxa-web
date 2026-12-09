import type { SLPage } from "./types";
import { img } from "./images";

/**
 * Pages villes du Bénin. Chaque page a un angle propre, tiré du profil
 * économique de la ville (faits déjà sourcés dans
 * src/app/pays/[pays]/[ville]/villes-content*.ts, recensement RGPH4, INSAE 2013).
 * Aucune réalisation locale n'est affichée.
 */

const UPDATED = "2026-12-09";

export const SL_VILLES: SLPage[] = [
  {
    path: "benin/cotonou",
    kind: "ville",
    title: "Installation de serveur local à Cotonou",
    seoTitle: "Installation de serveur local à Cotonou | Audyxa",
    metaDescription:
      "Serveur local pour les entreprises de Cotonou : commerce, transit, services. Dimensionnement, installation, sauvegarde hors site et suivi par Audyxa.",
    navLabel: "Cotonou",
    kicker: "Serveur local à Cotonou",
    answer:
      "Audyxa installe des serveurs d'entreprise sur site pour les organisations de Cotonou, centre économique du Bénin. Nous dimensionnons le serveur selon votre activité (commerce, transit, services), l'installons dans vos locaux, configurons la sauvegarde et assurons le suivi.",
    hero: img("salleServeur", "Salle informatique avec baies de serveurs"),
    areaServed: ["Cotonou", "Bénin"],
    blocks: [
      {
        heading: "Le contexte de Cotonou",
        paragraphs: [
          "Cotonou n'est pas la capitale officielle du Bénin, mais elle en est le centre économique : la ville concentre une grande part des sièges d'entreprises, des services et des activités liées au port autonome, point de transit pour une partie du commerce avec les pays sans accès à la mer. Elle comptait 679 012 habitants au recensement RGPH4 de l'INSAE (2013).",
          "Pour une entreprise de négoce, de transit ou de distribution, l'enjeu est la continuité : factures, déclarations, suivi des stocks et des dossiers clients doivent rester disponibles même pendant une coupure de la connexion internet.",
        ],
      },
      {
        heading: "Les besoins les plus fréquents à Cotonou",
        table: {
          headers: ["Activité", "Usage du serveur", "Priorité"],
          rows: [
            ["Négoce, import-export, transit", "Logiciel de gestion, dossiers d'expédition, facturation", "Continuité de service et sauvegarde hors site"],
            ["Distribution et commerce de gros", "Stocks, ventes, plusieurs points de vente", "Synchronisation entre sites"],
            ["Cabinets et services professionnels", "Dossiers clients, logiciel métier en réseau", "Confidentialité et droits d'accès"],
          ],
        },
      },
      {
        heading: "Sauvegarde hors site : ne pas tout garder dans le même bâtiment",
        paragraphs: [
          "Un serveur installé dans vos bureaux protège contre la perte d'un poste, pas contre un incendie, une inondation ou un vol dans ces mêmes bureaux. Nous prévoyons toujours une copie de sauvegarde conservée ailleurs : dans un autre site de l'entreprise, sur un support emporté régulièrement, ou chiffrée chez un hébergeur. Le choix dépend du volume de données et de la connexion disponible.",
          "Les options sont comparées dans notre article sur les [solutions de sauvegarde pour serveur d'entreprise](/serveur-local/articles/solutions-sauvegarde-serveur-entreprise).",
        ],
        image: img("sauvegarde", "Support de sauvegarde pour serveur d'entreprise"),
      },
      {
        heading: "Pour aller plus loin",
        paragraphs: [
          "Notre page [Audyxa à Cotonou](/pays/benin/cotonou) présente nos autres services dans la ville. Le déroulement complet d'un projet est décrit sur la page [installation de serveur local au Bénin](/serveur-local).",
        ],
      },
    ],
    faq: [
      {
        question: "Intervenez-vous dans les locaux à Cotonou ?",
        answer:
          "Notre fondateur est basé à Abomey-Calavi, dans l'agglomération de Cotonou. Les modalités d'intervention sur place sont précisées dans le devis selon la nature des travaux.",
      },
      {
        question: "Un serveur local est-il utile si notre connexion internet est bonne ?",
        answer:
          "Oui si vous voulez garder vos données dans vos locaux ou réduire votre dépendance à un service extérieur. Si ce n'est pas un enjeu, le cloud peut suffire : nous comparons les deux options lors du cadrage.",
      },
      {
        question: "Peut-on relier un entrepôt et un bureau situés à deux adresses différentes ?",
        answer:
          "Oui, par un accès chiffré entre les deux sites, ou par une synchronisation si la connexion est irrégulière.",
      },
    ],
    related: ["", "distribution", "benin/abomey-calavi", "articles/solutions-sauvegarde-serveur-entreprise"],
    updated: UPDATED,
  },

  {
    path: "benin/abomey-calavi",
    kind: "ville",
    title: "Installation de serveur local à Abomey-Calavi",
    seoTitle: "Installation de serveur local à Abomey-Calavi | Audyxa",
    metaDescription:
      "Serveur local à Abomey-Calavi, où est basé le fondateur d'Audyxa : écoles, centres de formation, PME. Installation, sauvegarde et suivi de proximité.",
    navLabel: "Abomey-Calavi",
    kicker: "Serveur local à Abomey-Calavi",
    answer:
      "Audyxa est basé à Abomey-Calavi et y installe des serveurs d'entreprise sur site pour les PME, les écoles et les centres de formation. La proximité facilite le cadrage dans vos locaux, la pose du matériel et les interventions de suivi.",
    hero: img("ecole", "Salle de formation équipée"),
    areaServed: ["Abomey-Calavi", "Bénin"],
    blocks: [
      {
        heading: "Une ville de formation et de services",
        paragraphs: [
          "Abomey-Calavi prolonge l'agglomération de Cotonou et compte parmi les communes du Bénin dont la population a le plus progressé : 655 965 habitants au recensement RGPH4 de l'INSAE (2013). Elle accueille l'Université d'Abomey-Calavi, la plus importante université publique du pays, et de nombreux établissements privés de formation.",
          "Cette concentration d'écoles, de centres de formation et de services associés crée des besoins précis : gestion des inscriptions et des notes, salles informatiques, ressources pédagogiques partagées.",
        ],
      },
      {
        heading: "Pour les établissements de formation",
        bullets: [
          "Un logiciel de gestion scolaire hébergé sur site : inscriptions, scolarité, notes, bulletins.",
          "Une salle informatique gérée depuis le serveur : comptes élèves, dossiers personnels, postes réinitialisables.",
          "Des ressources de cours accessibles sur le réseau interne sans consommer la connexion internet.",
          "Une séparation stricte entre le réseau administratif et le réseau des élèves.",
        ],
        paragraphs: [
          "Le détail figure sur notre page [serveur local pour école et établissement de formation](/serveur-local/ecole).",
        ],
      },
      {
        heading: "Ce que la proximité change",
        table: {
          headers: ["Étape", "Avantage d'être sur place"],
          rows: [
            ["Cadrage", "Visite des locaux, de l'emplacement prévu et de l'installation électrique"],
            ["Installation", "Pose, câblage et tests réalisés directement"],
            ["Formation", "Sessions en présentiel avec les équipes"],
            ["Panne matérielle", "Diagnostic et remplacement de pièce sans délai d'organisation à distance"],
          ],
        },
        image: img("technicien", "Technicien intervenant sur un serveur"),
      },
    ],
    faq: [
      {
        question: "Audyxa a-t-il des bureaux à Abomey-Calavi ?",
        answer:
          "Notre fondateur est basé à Abomey-Calavi. Contactez-nous pour organiser un rendez-vous dans vos locaux.",
      },
      {
        question: "Une petite école a-t-elle besoin d'un vrai serveur ?",
        answer:
          "Cela dépend du nombre d'élèves, du logiciel de gestion et de la salle informatique. Un NAS professionnel peut suffire au départ ; un serveur devient utile quand plusieurs services y travaillent en même temps.",
      },
      {
        question: "Proposez-vous la maintenance du serveur après l'installation ?",
        answer:
          "Oui : mises à jour, vérification des sauvegardes et intervention en cas de panne, selon le niveau de suivi défini dans le devis.",
      },
    ],
    related: ["", "ecole", "benin/cotonou", "articles/cahier-des-charges-serveur-local"],
    updated: UPDATED,
  },

  {
    path: "benin/porto-novo",
    kind: "ville",
    title: "Installation de serveur local à Porto-Novo",
    seoTitle: "Installation de serveur local à Porto-Novo | Audyxa",
    metaDescription:
      "Serveur local à Porto-Novo pour institutions, administrations et entreprises : cahier des charges, appels d'offres, installation et sécurisation des données.",
    navLabel: "Porto-Novo",
    kicker: "Serveur local à Porto-Novo",
    answer:
      "Audyxa accompagne les institutions, structures publiques et entreprises de Porto-Novo qui veulent héberger leurs données et leurs plateformes de gestion sur un serveur installé dans leurs locaux. Nous intervenons du cahier des charges jusqu'à l'installation, la sauvegarde et le suivi.",
    hero: img("baieRack", "Baie de serveurs dans un local technique"),
    areaServed: ["Porto-Novo", "Bénin"],
    blocks: [
      {
        heading: "Une capitale administrative",
        paragraphs: [
          "Porto-Novo est la capitale constitutionnelle du Bénin et le siège de l'Assemblée nationale. Son tissu économique est marqué par l'administration publique et les services, avec 264 320 habitants au recensement RGPH4 de l'INSAE (2013).",
          "Les structures publiques et parapubliques ont souvent des exigences fortes : données de citoyens ou d'usagers, archives, circuits de validation, et achats encadrés par les règles des marchés publics.",
        ],
      },
      {
        heading: "Plateforme de gestion on-premise et appels d'offres",
        paragraphs: [
          "Quand une institution veut une plateforme de gestion hébergée sur ses propres serveurs, le projet passe généralement par un cahier des charges, puis par une consultation. Un cahier des charges flou produit des offres impossibles à comparer. Nous aidons à le structurer : besoins fonctionnels, nombre d'utilisateurs, exigences de disponibilité, sauvegarde, sécurité, transfert de compétences.",
          "Notre guide [rédiger le cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local) donne la structure à suivre.",
        ],
        steps: [
          { title: "Expression des besoins", text: "Recenser les services, les utilisateurs, les données et les contraintes légales." },
          { title: "Cahier des charges", text: "Décrire les résultats attendus et les exigences mesurables, sans imposer une marque." },
          { title: "Analyse des offres", text: "Comparer les réponses sur des critères définis à l'avance." },
          { title: "Réception", text: "Vérifier l'installation, la documentation et un test de restauration avant validation." },
        ],
      },
      {
        heading: "Données personnelles et administrations",
        paragraphs: [
          "Héberger des données d'usagers sur son propre serveur ne dispense pas des obligations prévues par le Code du numérique et contrôlées par l'APDP. Voir notre article [protection des données et serveur local au Bénin](/serveur-local/articles/protection-donnees-serveur-local-benin).",
        ],
        image: img("dossiers", "Archives et dossiers administratifs"),
      },
    ],
    faq: [
      {
        question: "Pouvez-vous rédiger le cahier des charges d'un appel d'offres ?",
        answer:
          "Nous pouvons vous aider à structurer les besoins techniques et les critères de réception. La procédure de passation reste celle de votre organisation et des règles applicables.",
      },
      {
        question: "Répondez-vous aux appels d'offres pour une plateforme on-premise ?",
        answer:
          "Nous étudions les dossiers de consultation au cas par cas. Envoyez-nous le dossier via le formulaire de devis.",
      },
      {
        question: "Comment garantir la disponibilité d'un serveur d'institution ?",
        answer:
          "Par des disques redondants, une alimentation protégée, une surveillance, des sauvegardes testées et une procédure écrite de reprise en cas de panne.",
      },
    ],
    related: ["", "articles/cahier-des-charges-serveur-local", "articles/protection-donnees-serveur-local-benin", "notaire"],
    updated: UPDATED,
  },

  {
    path: "benin/parakou",
    kind: "ville",
    title: "Installation de serveur local à Parakou",
    seoTitle: "Installation de serveur local à Parakou | Audyxa",
    metaDescription:
      "Serveur local à Parakou pour commerce, coton et transit vers le Niger : logiciel de gestion sur site, sauvegarde, onduleur et suivi à distance par Audyxa.",
    navLabel: "Parakou",
    kicker: "Serveur local à Parakou",
    answer:
      "Audyxa installe des serveurs d'entreprise sur site pour les organisations de Parakou, carrefour commercial du nord du Bénin. Le projet combine un cadrage et une configuration à distance avec une intervention sur place pour la pose, puis un suivi à distance par accès chiffré.",
    hero: img("petitServeur", "Petit serveur et disque de sauvegarde externe"),
    areaServed: ["Parakou", "Bénin"],
    blocks: [
      {
        heading: "Le contexte de Parakou",
        paragraphs: [
          "Parakou est la plus grande ville du nord du Bénin, avec 255 478 habitants au recensement RGPH4 de l'INSAE (2013). Terminus de la voie ferrée venant de Cotonou et point de passage de la route vers le Niger, elle est historiquement liée au commerce du coton et aux échanges avec les pays sahéliens voisins.",
          "Les entreprises de négoce, de transport et de transformation y gèrent des stocks importants et des flux entre plusieurs sites. Un logiciel de gestion central sur un serveur fiable limite les écarts d'inventaire.",
        ],
      },
      {
        heading: "Organisation d'un projet à Parakou",
        table: {
          headers: ["Étape", "Mode", "Détail"],
          rows: [
            ["Cadrage", "À distance", "Entretiens, inventaire des logiciels, photos des locaux"],
            ["Achat du matériel", "Sur place, par vous", "Fournisseur local sur la base de notre configuration, pour la garantie"],
            ["Pose et câblage", "Sur place", "Intervention dont les modalités sont fixées au devis"],
            ["Configuration", "À distance ou sur place", "Système, logiciel de gestion, sauvegarde"],
            ["Suivi", "À distance", "Surveillance, mises à jour, vérification des sauvegardes"],
          ],
        },
      },
      {
        heading: "Préparer le serveur à fonctionner de façon autonome",
        bullets: [
          "Un onduleur avec arrêt automatique propre en cas de coupure prolongée.",
          "Des alertes envoyées par e-mail en cas de disque défaillant ou de sauvegarde échouée.",
          "Une procédure écrite pour le référent sur place : redémarrage, vérification des voyants, contact.",
          "Un accès à distance chiffré pour intervenir sans déplacement sur les problèmes logiciels.",
        ],
        image: img("onduleur", "Onduleur protégeant un serveur"),
      },
    ],
    faq: [
      {
        question: "Faut-il un déplacement depuis le sud du Bénin pour chaque problème ?",
        answer:
          "Non. Les problèmes logiciels se traitent à distance par accès chiffré. Un déplacement n'est nécessaire que pour une panne matérielle ou des travaux physiques.",
      },
      {
        question: "Peut-on acheter le matériel à Parakou ?",
        answer:
          "Oui, et c'est souvent préférable pour la garantie. Nous rédigeons la configuration attendue pour consulter les fournisseurs.",
      },
      {
        question: "Comment gérer un entrepôt à Parakou et un siège à Cotonou ?",
        answer:
          "Par un serveur central et un accès chiffré entre les sites, ou par un serveur dans chaque site avec synchronisation si la connexion est irrégulière.",
      },
    ],
    related: ["", "distribution", "afrique-francophone", "benin/cotonou"],
    updated: UPDATED,
  },
];
