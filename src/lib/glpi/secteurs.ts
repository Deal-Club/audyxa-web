import type { SLBlock, SLPage, SLSource, SLTable } from "@/lib/serveur-local/types";
import type { SLImageKey } from "@/lib/serveur-local/images";
import type { GlpiImageKey } from "./images";
import { CONSULTED, DEMARCHE_STEPS, SRC, glpiPage } from "./build";

interface SecteurInput {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  navLabel: string;
  answer: string;
  hero: SLImageKey | GlpiImageKey;
  heroAlt?: string;
  probleme: string[];
  contexte?: SLBlock;
  besoins: string[];
  table: SLTable;
  faq: { question: string; answer: string }[];
  sources: SLSource[];
  related: string[];
}

function secteur(p: SecteurInput): SLPage {
  return glpiPage({
    path: `secteurs/${p.slug}`,
    kind: "secteur",
    title: p.title,
    seoTitle: p.seoTitle,
    metaDescription: p.metaDescription,
    navLabel: p.navLabel,
    answer: p.answer,
    hero: p.hero,
    heroAlt: p.heroAlt,
    blocks: [
      { heading: "Le problème", paragraphs: p.probleme },
      ...(p.contexte ? [p.contexte] : []),
      {
        heading: "Ce que GLPI apporte dans ce secteur",
        paragraphs: ["Les besoins ci-dessous sont des besoins courants, formulés par nous : ils ne s'appuient pas sur une enquête et seront confirmés avec vous au cadrage."],
        bullets: p.besoins,
      },
      { heading: "En un coup d'œil", table: p.table },
      { heading: "Comment nous procédons", steps: DEMARCHE_STEPS },
      {
        heading: "Ce que vous recevez",
        bullets: [
          "Un périmètre écrit adapté à votre organisation.",
          "Une instance GLPI paramétrée et une documentation d'exploitation.",
          "Une formation de vos équipes sur leurs cas réels.",
        ],
      },
    ],
    faq: p.faq,
    sources: p.sources,
    related: p.related,
    areaServed: ["Bénin"],
  });
}

const SRC_PSSIE: SLSource = { label: "CIO Mag, « Cybersécurité : des décideurs et hauts responsables béninois sensibilisés sur la PSSIE » (presse)", url: "https://cio-mag.com/cybersecurite-des-decideurs-et-hauts-responsables-beninois-sensibilises-sur-la-pssie", consultedOn: CONSULTED };
const SRC_RSSI: SLSource = { label: "gouv.bj : deuxième Conférence des RSSI, 25 juin 2026", url: "https://www.gouv.bj/article/3560/deuxieme-conference-rssi-ministre-mahuna-akplogan-pose-securite-numerique-coeur-ambition-etat-augmente/", consultedOn: CONSULTED };
const SRC_UMOA1: SLSource = { label: "Sika Finance, « UMOA : les établissements financiers ont 18 mois, dès janvier 2027, pour créer une fonction cybersécurité et nommer un RSSI » (presse, 4 décembre 2026)", url: "https://www.sikafinance.com/marches/umoa-les-etablissements-financiers-ont-18-mois-des-janvier-2027-pour-creer-une-fonction-cybersecurite-et-nommer-un-rssi_66149", consultedOn: CONSULTED };
const SRC_UMOA2: SLSource = { label: "OSIRIS, reprise Agence Ecofin, nouvelle réglementation sur la cybersécurité bancaire (presse, 4 décembre 2026)", url: "https://www.osiris.sn/umoa-la-nouvelle-reglementation-sur-la-cybersecurite-bancaire-entre-en-vigueur.html", consultedOn: CONSULTED };
const SRC_UMOA3: SLSource = { label: "Bénin Web TV, « UMOA : les banques ont 18 mois pour renforcer leur cybersécurité » (presse, 5 décembre 2026)", url: "https://beninwebtv.bj/umoa-banques-nouvelles-obligations-cybersecurite-2027/", consultedOn: CONSULTED };
const SRC_ELEARN: SLSource = { label: "WeAreTech Africa, « Le Bénin investit dans l'e-learning pour moderniser l'enseignement supérieur » (presse, 3 juillet 2026)", url: "https://www.wearetech.africa/fr/fils/actualites/tech/le-benin-investit-dans-l-e-learning-pour-moderniser-l-enseignement-superieur", consultedOn: CONSULTED };
const SRC_GUCE: SLSource = { label: "Portail GUCE Bénin : le guichet unique du commerce extérieur", url: "https://guce.gouv.bj/en/custom-pages/the-national-single-window-for-foreign-trade-in-benin", consultedOn: CONSULTED };
const SRC_DOUANES: SLSource = { label: "Direction générale des douanes du Bénin : site de reprise informatique du GUCE", url: "https://douanes.gouv.bj/en/dematerialisation-des-procedures-de-dedouanement-via-le-guichet-unique-du-commerce-exterieur-guce-mise-en-service-officielle-du-site-de-reprise-informatique-du-guce/", consultedOn: CONSULTED };

export const GLPI_SECTEURS: SLPage[] = [
  secteur({
    slug: "administrations",
    title: "GLPI pour les administrations au Bénin",
    seoTitle: "GLPI pour les administrations au Bénin | Audyxa",
    metaDescription:
      "GLPI pour administrations et services publics au Bénin : inventaire du parc, guichet de tickets, suivi du matériel et des licences. Cadrage Audyxa sur devis.",
    navLabel: "Administrations",
    answer:
      "Pour une administration béninoise, GLPI offre un guichet unique de tickets, un inventaire à jour des postes et serveurs et un suivi des licences et contrats. Audyxa l'installe sur votre serveur local ou le fait héberger, et forme vos agents. Nous ne revendiquons aucune référence dans le secteur public.",
    hero: "gAdministration",
    probleme: [
      "Entre directions et sites, le parc informatique se renouvelle par à-coups, les pannes remontent par téléphone, et personne n'a de vue d'ensemble sur le matériel, les licences et les incidents.",
    ],
    contexte: {
      heading: "Le contexte béninois, selon les sources consultées",
      paragraphs: [
        "La presse spécialisée rapporte que le décret n° 2021-550 du 27 octobre 2021 approuve la Politique de sécurité des systèmes d'information de l'État (PSSIE), et que des responsables ont été invités à désigner un RSSI et à prévoir un budget annuel de sécurité numérique. Nous n'avons pas pu lire le décret lui-même (document scanné) : vérifiez le texte avant d'en tirer une obligation.",
        "La Stratégie nationale de sécurité numérique a été approuvée en Conseil des ministres le 6 mai 2020 et comporte 47 actions sur trois ans (page gouv.bj, à vérifier). L'ASIN a organisé à Cotonou, le 25 juin 2026, la deuxième Conférence des RSSI.",
        "GLPI ne rend pas une administration conforme à une politique de sécurité : il fournit des inventaires et une traçabilité des incidents et des changements, utiles pour documenter ce que vous faites.",
      ],
    },
    besoins: [
      "Inventaire du parc de postes, serveurs et équipements réseau par direction ou par site.",
      "Guichet de support unique pour les agents, avec suivi des tickets et des délais.",
      "Suivi du cycle de vie, des licences et des garanties du matériel.",
      "Traçabilité des changements et des incidents.",
    ],
    table: {
      headers: ["Besoin", "Brique GLPI", "Page détaillée"],
      rows: [
        ["Savoir ce qu'on possède", "Inventaire et actifs", "[Inventaire](/glpi/inventaire)"],
        ["Répondre aux agents", "Tickets et SLA", "[Helpdesk](/glpi/helpdesk)"],
        ["Suivre contrats et licences", "Gestion", "[Licences et contrats](/glpi/licences-contrats-budgets)"],
        ["Garder les données chez soi", "Serveur local", "[Installation locale](/glpi/installation-serveur-local)"],
      ],
    },
    faq: [
      { question: "GLPI convient-il à une administration de grande taille ?", answer: "Les entités de GLPI permettent d'organiser plusieurs directions dans une même instance. Le dimensionnement se décide au cadrage." },
      { question: "Les données restent-elles au Bénin ?", answer: "Avec une installation sur serveur local, oui, elles restent sur votre site. Avec un cloud, il faut vérifier le lieu d'hébergement." },
      { question: "Peut-on répondre à un appel d'offres avec GLPI ?", answer: "GLPI étant libre, il n'y a pas de licence à acheter ; le coût se compose de l'installation, de la formation et du support. Contactez-nous avec le cahier des charges." },
    ],
    sources: [SRC_PSSIE, SRC_RSSI, SRC.repo, SRC.prereq],
    related: ["installation-serveur-local", "inventaire", "support"],
  }),

  secteur({
    slug: "banques-microfinances",
    title: "GLPI pour banques et microfinances au Bénin",
    seoTitle: "GLPI pour banques et microfinances | Audyxa",
    metaDescription:
      "GLPI pour banques et institutions de microfinance : inventaire des actifs, registre des incidents horodatés, suivi des prestataires. Contexte UMOA, selon la presse.",
    navLabel: "Banques et microfinances",
    answer:
      "Pour une banque ou une institution de microfinance, GLPI tient l'inventaire des actifs des agences et du siège, un registre horodaté des incidents et le suivi des contrats de maintenance. Audyxa le met en place sur serveur local ou hébergé. GLPI aide à documenter, il ne garantit aucune conformité.",
    hero: "gBanque",
    probleme: [
      "Un réseau d'agences multiplie les postes, imprimantes et équipements réseau. Quand un incident survient, il faut savoir quand il a commencé, qui l'a traité et quel actif était touché.",
    ],
    contexte: {
      heading: "Le cadre réglementaire, selon la presse",
      paragraphs: [
        "Selon trois médias (Sika Finance, OSIRIS reprenant l'Agence Ecofin, Bénin Web TV), la Commission bancaire de l'UMOA a adopté à Abidjan le 1er décembre 2026 la circulaire n° 011-2026/CB/CS sur la cybersécurité, applicable au 1er janvier 2027. Elle prévoirait une fonction cybersécurité indépendante de la DSI, un RSSI, la notification des incidents majeurs sous 10 heures, des tests annuels de restauration des sauvegardes et un plan de continuité.",
        "Nous n'avons pas pu ouvrir le texte de la circulaire : ces éléments viennent de la presse et sont à vérifier auprès de la Commission bancaire ou de la BCEAO. D'après Sika Finance, le texte ne mentionne pas explicitement les systèmes financiers décentralisés (microfinance) ; nous n'affirmons donc pas que votre institution de microfinance est concernée.",
        "Dans ce cadre, GLPI peut servir à tenir un registre des incidents horodaté et un inventaire des actifs. Il ne remplace ni un RSSI, ni des tests d'intrusion, ni une politique de sécurité.",
      ],
    },
    besoins: [
      "Inventaire des actifs des agences et du siège, rattaché à une gestion des changements.",
      "Registre des incidents avec horodatage.",
      "Gestion des correctifs et du cycle de vie des postes et serveurs.",
      "Suivi des prestataires et des contrats de maintenance.",
    ],
    table: {
      headers: ["Point cité par la presse", "Ce que GLPI peut documenter", "Ce qu'il ne fait pas"],
      rows: [
        ["Notification des incidents sous 10 h", "Date et heure de création et de résolution d'un ticket", "Ne notifie pas le régulateur à votre place"],
        ["Tests de restauration des sauvegardes", "Rappel de la tâche et trace dans un ticket", "Ne réalise pas le test"],
        ["Inventaire des actifs", "Base d'actifs avec statuts et emplacements", "Ne remplace pas un contrôle d'accès"],
      ],
    },
    faq: [
      { question: "GLPI nous rend-il conformes à la circulaire de l'UMOA ?", answer: "Non. Il aide à tenir un inventaire et un registre d'incidents, mais la conformité relève de votre organisation. Le texte de la circulaire reste à vérifier auprès de l'autorité." },
      { question: "Les institutions de microfinance sont-elles visées ?", answer: "D'après Sika Finance, le texte ne les mentionne pas explicitement. Vérifiez auprès de votre autorité de tutelle." },
      { question: "Où héberger GLPI pour une banque ?", answer: "Le choix dépend de votre politique de sécurité et de l'avis de votre régulateur. Un serveur local est une option ; nous en discutons au cadrage." },
    ],
    sources: [SRC_UMOA1, SRC_UMOA2, SRC_UMOA3, SRC.tickets, SRC.assets],
    related: ["installation-serveur-local", "helpdesk", "parc-cmdb"],
  }),

  secteur({
    slug: "sante",
    title: "GLPI pour les établissements de santé",
    seoTitle: "GLPI pour établissements de santé | Audyxa",
    metaDescription:
      "GLPI pour cliniques, centres et hôpitaux au Bénin : inventaire du matériel informatique et biomédical, suivi des pannes sur sites dispersés. Cadrage Audyxa.",
    navLabel: "Santé",
    answer:
      "Pour un établissement de santé, GLPI permet d'inventorier le matériel informatique et d'autres équipements, de suivre les pannes sur plusieurs sites et de piloter licences et sauvegardes. Audyxa cadre le besoin avec vous. Nous n'avons trouvé aucun cadre béninois spécifique à citer, donc nous n'en invoquons aucun.",
    hero: "gSante",
    probleme: [
      "Un poste d'accueil, de pharmacie ou de laboratoire en panne bloque le service. Quand les formations sanitaires sont dispersées, les pannes remontent tard et le matériel se suit mal.",
    ],
    contexte: {
      heading: "Ce que nous n'affirmons pas",
      paragraphs: [
        "Nous n'avons pas pu confirmer de cadre béninois propre à la sécurité des systèmes d'information des établissements de santé. Nous ne citons donc ni obligation, ni norme sanitaire. Les données de santé étant sensibles, leur traitement relève de la loi sur les données personnelles et de vos autorités de tutelle : ne les placez pas dans GLPI sans avoir défini ce qui doit y figurer.",
        "GLPI sert ici à gérer le parc et les tickets de support, pas les dossiers de patients.",
      ],
    },
    besoins: [
      "Inventaire du matériel informatique par formation sanitaire.",
      "Support aux utilisateurs sur des sites dispersés, avec suivi des pannes.",
      "Suivi des postes critiques (accueil, pharmacie, laboratoire).",
      "Suivi des licences et des sauvegardes.",
    ],
    table: {
      headers: ["Besoin", "Brique GLPI", "Remarque"],
      rows: [
        ["Pannes sur plusieurs sites", "Tickets et entités", "[Helpdesk](/glpi/helpdesk)"],
        ["Matériel à suivre", "Actifs et statuts", "[Parc et CMDB](/glpi/parc-cmdb)"],
        ["Types d'équipements propres au secteur", "Définitions d'actifs (GLPI 11)", "À valider au cadrage"],
      ],
    },
    faq: [
      { question: "Peut-on suivre le matériel biomédical dans GLPI ?", answer: "Les définitions d'actifs de GLPI 11 permettent de créer des types d'actifs personnalisés. Nous vérifions avec vous si c'est pertinent pour votre établissement." },
      { question: "GLPI peut-il contenir des données de patients ?", answer: "Nous le déconseillons : GLPI sert à gérer le parc et le support, pas les dossiers médicaux. Définissez ce qui peut figurer dans les tickets." },
      { question: "Faut-il un serveur dans chaque site ?", answer: "Non, une instance centrale suffit en général, avec des entités par site. Le choix dépend de votre connexion." },
    ],
    sources: [SRC.assets, SRC.assetDefs, SRC.entities, SRC.tickets],
    related: ["helpdesk", "parc-cmdb", "installation-serveur-local"],
  }),

  secteur({
    slug: "ecoles-universites",
    title: "GLPI pour écoles et universités",
    seoTitle: "GLPI pour écoles et universités | Audyxa",
    metaDescription:
      "GLPI pour écoles et universités au Bénin : parc de salles informatiques, support aux enseignants, maintenance des salles connectées. Cadrage Audyxa.",
    navLabel: "Écoles et universités",
    answer:
      "Pour une école ou une université, GLPI inventorie les salles informatiques et les postes administratifs, centralise les demandes du personnel et suit la maintenance des équipements. Audyxa installe et paramètre l'outil, puis forme vos équipes avant la rentrée, quand les demandes se concentrent.",
    hero: "gEcole",
    probleme: [
      "Un établissement a des salles informatiques, des postes administratifs, des vidéoprojecteurs et des demandes qui s'accumulent à la rentrée. Sans outil, le suivi se perd d'une année à l'autre.",
    ],
    contexte: {
      heading: "Le contexte béninois, selon un média spécialisé",
      paragraphs: [
        "Selon WeAreTech Africa (3 juillet 2026), le Conseil des ministres du Bénin a autorisé, le 1er juillet 2026, des contrats pour un projet national d'e-learning avec la plateforme etudiant.bj, des amphithéâtres connectés et des studios d'enseignement ; l'enseignement à distance doit débuter avec l'année académique 2026-2027 dans quatre universités publiques, dont celles d'Abomey-Calavi et de Parakou.",
        "Cette information vient d'un média, pas du communiqué du Conseil des ministres : à vérifier. Elle montre un besoin de maintenance d'équipements de salles connectées, mais nous ne prétendons ni participer à ce projet ni y fournir quoi que ce soit.",
      ],
    },
    besoins: [
      "Inventaire des salles informatiques, postes administratifs et équipements audiovisuels.",
      "Support aux enseignants et au personnel, avec pics de demandes à la rentrée.",
      "Suivi de la maintenance des équipements de salles connectées.",
      "Gestion des licences de logiciels pédagogiques.",
    ],
    table: {
      headers: ["Moment de l'année", "Besoin", "Brique GLPI"],
      rows: [
        ["Avant la rentrée", "Contrôle du parc des salles", "[Inventaire](/glpi/inventaire)"],
        ["Rentrée", "Afflux de demandes", "[Helpdesk](/glpi/helpdesk) et [formulaires](/glpi/catalogue-formulaires)"],
        ["En cours d'année", "Licences et contrats", "[Licences et contrats](/glpi/licences-contrats-budgets)"],
      ],
    },
    faq: [
      { question: "Les élèves peuvent-ils ouvrir des tickets ?", answer: "C'est possible en leur créant un profil limité, mais ce choix augmente le volume de demandes. Nous le décidons avec la direction." },
      { question: "GLPI gère-t-il les notes ou les inscriptions ?", answer: "Non, GLPI est un outil de parc et de support, pas un logiciel de gestion scolaire." },
      { question: "Peut-on suivre plusieurs campus ?", answer: "Oui, avec des entités par site dans une même instance." },
    ],
    sources: [SRC_ELEARN, SRC.entities, SRC.catalog],
    related: ["inventaire", "formation", "helpdesk"],
  }),

  secteur({
    slug: "industrie-logistique",
    title: "GLPI pour industrie et logistique",
    seoTitle: "GLPI pour l'industrie et la logistique | Audyxa",
    metaDescription:
      "GLPI pour entreprises industrielles et logistiques au Bénin : inventaire des terminaux et postes d'entrepôt, support réactif, suivi des interventions par site.",
    navLabel: "Industrie et logistique",
    answer:
      "Pour une entreprise industrielle ou logistique, GLPI inventorie terminaux, imprimantes d'étiquettes et postes d'entrepôt, trace les pannes avec un support réactif et suit les interventions de maintenance par site. Audyxa le paramètre autour de vos horaires et de vos sites. Le contexte douanier cité ci-dessous est un repère, pas une obligation.",
    hero: "gEntrepot",
    probleme: [
      "Un entrepôt ou une usine travaille en continu : quand un terminal ou une imprimante d'étiquettes tombe en panne, le flux s'arrête. Le besoin est de savoir vite quel équipement, où, et qui intervient.",
    ],
    contexte: {
      heading: "Un repère : les échanges électroniques avec les douanes",
      paragraphs: [
        "Le Guichet unique du commerce extérieur (GUCE) du Bénin, lancé en 2018, est un portail transactionnel unique reliant ministères, douanes et opérateurs. La Direction générale des douanes a mis en service le 3 décembre 2018 un site de reprise informatique du GUCE pour maintenir les services en ligne en cas de sinistre sur le site principal.",
        "Pour un opérateur qui dépend de ces échanges, les postes concernés sont critiques : ces faits illustrent cette dépendance. Ils ne constituent pas une obligation réglementaire pour votre entreprise, et nous n'avons trouvé aucun cadre sectoriel de sécurité informatique pour l'industrie.",
      ],
    },
    besoins: [
      "Inventaire des terminaux, scanners, imprimantes d'étiquettes et postes d'entrepôt.",
      "Support réactif pour des sites en activité continue.",
      "Suivi des interventions de maintenance par site.",
      "Procédures de continuité pour les postes dépendant d'échanges électroniques.",
    ],
    table: {
      headers: ["Situation", "Réponse GLPI", "Page"],
      rows: [
        ["Panne d'un terminal", "Ticket priorisé selon urgence et impact", "[Helpdesk](/glpi/helpdesk)"],
        ["Équipements de plusieurs sites", "Entités et emplacements", "[Parc et CMDB](/glpi/parc-cmdb)"],
        ["Équipements réseau et imprimantes", "Découverte et inventaire SNMP", "[Inventaire](/glpi/inventaire)"],
      ],
    },
    faq: [
      { question: "GLPI gère-t-il la maintenance des machines de production ?", answer: "Non, ce n'est pas un module documenté. Il suit les équipements informatiques et leurs interventions. Pour la maintenance industrielle, il faut un outil dédié." },
      { question: "Peut-on suivre des terminaux de scan ?", answer: "Oui comme actifs, saisis à la main ou importés. L'inventaire automatique concerne surtout les postes et équipements réseau." },
      { question: "Le support peut-il être prioritaire la nuit ?", answer: "Les niveaux de service se définissent dans la convention de support après échange. Aucun horaire n'est promis ici." },
    ],
    sources: [SRC_GUCE, SRC_DOUANES, SRC.tickets, SRC.agentNi],
    related: ["helpdesk", "inventaire", "support"],
  }),

  secteur({
    slug: "ong",
    title: "GLPI pour les ONG et projets de développement",
    seoTitle: "GLPI pour les ONG et projets | Audyxa",
    metaDescription:
      "GLPI pour ONG au Bénin : registre du matériel financé par projet, support aux équipes de terrain, suivi des équipements en fin de projet. Cadrage Audyxa.",
    navLabel: "ONG",
    answer:
      "Pour une ONG, GLPI tient un registre du matériel informatique financé par projet avec son affectation et sa localisation, assure le support des équipes réparties entre siège et terrain et trace les incidents. Audyxa cadre l'outil avec vous. Nous ne citons aucune exigence de bailleur, faute de source vérifiée.",
    hero: "disqueExterne",
    probleme: [
      "Le matériel arrive avec un projet, circule entre équipes et doit parfois être transféré ou mis au rebut à la fin du financement. Sans registre, on perd la trace de ce qui appartient à quel projet.",
    ],
    contexte: {
      heading: "Ce que nous n'affirmons pas",
      paragraphs: [
        "Nous n'avons vérifié aucune exigence de bailleur sur la gestion des actifs informatiques. Ne prenez donc pas cette page comme une garantie de conformité à un audit : consultez les conditions de vos conventions de financement.",
      ],
    },
    besoins: [
      "Registre des actifs informatiques financés par projet, avec affectation et localisation.",
      "Support aux équipes réparties entre bureau central et terrain.",
      "Suivi des équipements en fin de projet : transfert, réaffectation, mise au rebut.",
      "Traçabilité des incidents et des accès.",
    ],
    table: {
      headers: ["Besoin", "Brique GLPI", "Remarque"],
      rows: [
        ["Un projet, un budget", "Budgets et entités", "[Licences et budgets](/glpi/licences-contrats-budgets)"],
        ["Équipes sur le terrain", "Tickets et catalogue", "[Helpdesk](/glpi/helpdesk)"],
        ["Fin de projet", "Statuts d'actifs (affecté, mis au rebut)", "[Parc et CMDB](/glpi/parc-cmdb)"],
      ],
    },
    faq: [
      { question: "GLPI fonctionne-t-il avec une connexion limitée sur le terrain ?", answer: "GLPI est une application web : il faut une connexion pour y accéder. Nous évaluons avec vous les conditions réelles de connexion avant de proposer une architecture." },
      { question: "Peut-on séparer les actifs par projet ?", answer: "Les entités et les budgets permettent de rattacher des éléments à un projet ; le modèle exact se conçoit au cadrage." },
      { question: "Faut-il un serveur local ou un cloud ?", answer: "Cela dépend de votre budget, de votre connexion et de vos données. Nous comparons les options avec vous." },
    ],
    sources: [SRC.budgets, SRC.entities, SRC.assets],
    related: ["parc-cmdb", "glpi-network-cloud", "support"],
  }),
];
