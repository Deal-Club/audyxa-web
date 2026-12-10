import type { SLBlock, SLPage, SLSource } from "./types";
import { img, type SLImageKey } from "./images";

/**
 * Pages pays : faits juridiques relevés le 2026-12-09 (textes officiels
 * quand ils étaient accessibles). Quand seule une source secondaire existe
 * (presse, synthèse d'un cabinet d'avocats), la page le dit explicitement.
 * Aucune réalisation ni présence locale d'Audyxa n'est affirmée.
 */

const D = "2026-12-09";

interface PaysInput {
  slug: string;
  name: string;
  /** « au Togo », « en Côte d'Ivoire »... */
  inName: string;
  answer: string;
  metaDescription: string;
  hero: SLImageKey;
  heroAlt: string;
  dataBlock: SLBlock;
  transferBlock: SLBlock;
  procurementBlock: SLBlock;
  faq: { question: string; answer: string }[];
  sources: SLSource[];
  related: string[];
}

function buildPays(p: PaysInput): SLPage {
  return {
    path: `pays/${p.slug}`,
    kind: "pays",
    title: `Serveur local d'entreprise ${p.inName}`,
    seoTitle: `Serveur local d'entreprise ${p.inName} | Audyxa`,
    metaDescription: p.metaDescription,
    navLabel: p.name,
    kicker: `Serveur local ${p.inName}`,
    answer: p.answer,
    hero: img(p.hero, p.heroAlt),
    areaServed: [p.name],
    blocks: [
      p.dataBlock,
      p.transferBlock,
      p.procurementBlock,
      {
        heading: `Organisation d'un projet ${p.inName}`,
        paragraphs: [
          `Le cadrage, le dimensionnement, la configuration logicielle et le suivi se font à distance ; la pose du matériel et le câblage demandent une présence sur place. La répartition détaillée figure sur notre page [serveur local en Afrique francophone](/serveur-local/afrique-francophone). Les modalités d'intervention ${p.inName} sont précisées dans le devis.`,
          `Pour nos autres services ${p.inName}, voir la page [Audyxa ${p.inName}](/pays/${p.slug}).`,
        ],
      },
    ],
    faq: p.faq,
    sources: p.sources,
    related: p.related,
    updated: D,
  };
}

const CAVEAT =
  "Ce résumé ne remplace pas un avis juridique : vérifiez auprès de l'autorité compétente avant de mettre un traitement en service.";

export const SL_PAYS: SLPage[] = [
  /* ------------------------------- Togo -------------------------------- */
  buildPays({
    slug: "togo",
    name: "Togo",
    inName: "au Togo",
    answer:
      "Une entreprise togolaise qui installe un serveur local doit déclarer à l'IPDCP les traitements de données personnelles qu'il héberge, conformément à la loi n° 2019-014 du 29 octobre 2019. Audyxa accompagne le projet à distance (cadrage, configuration, suivi) et organise sur place la pose du matériel.",
    metaDescription:
      "Serveur local au Togo : loi n° 2019-014, déclaration à l'IPDCP, transferts de données à l'étranger, commande publique (ARCOP). Cadrage à distance par Audyxa.",
    hero: "baieRack",
    heroAlt: "Baie de serveurs dans un local technique",
    dataBlock: {
      heading: "Données personnelles : la loi et l'IPDCP",
      paragraphs: [
        "Le Togo encadre les données personnelles par la loi n° 2019-014 du 29 octobre 2019, publiée au Journal officiel. L'Instance de Protection des Données à Caractère Personnel (IPDCP), autorité administrative indépendante créée par cette loi, en contrôle l'application.",
        "Hors régimes particuliers prévus aux articles 5, 8 et 9, les traitements de données personnelles font l'objet d'une déclaration auprès de l'IPDCP (article 6). L'IPDCP délivre un récépissé dans un délai d'un mois au plus, après quoi le traitement peut être mis en œuvre. " + CAVEAT,
      ],
    },
    transferBlock: {
      heading: "Ce que cela change pour l'hébergement",
      paragraphs: [
        "Selon son site, l'IPDCP autorise les transferts de données à l'étranger. Garder le serveur principal et sa sauvegarde locale au Togo évite de faire de chaque copie un transfert. Si une sauvegarde hors site est envoyée dans un cloud à l'étranger, renseignez-vous auprès de l'IPDCP avant de la mettre en place.",
      ],
      table: {
        headers: ["Copie", "Emplacement conseillé", "Point à vérifier"],
        rows: [
          ["Serveur principal", "Dans vos locaux", "Déclaration des traitements à l'IPDCP"],
          ["Sauvegarde locale", "NAS ou disque dédié, sur site", "Chiffrement et droits d'accès"],
          ["Sauvegarde hors site", "Second site au Togo ou support emporté", "Autorisation de l'IPDCP si la copie part à l'étranger"],
        ],
      },
    },
    procurementBlock: {
      heading: "Commande publique",
      paragraphs: [
        "Les marchés publics togolais relèvent de l'Autorité de Régulation de la Commande Publique (ARCOP), dont le site arcop.tg remplace l'ancien portail de l'ARMP. Pour une institution qui veut une plateforme de gestion hébergée sur ses propres serveurs, la qualité du cahier des charges technique conditionne la comparabilité des offres : voir notre guide [rédiger le cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local).",
      ],
    },
    faq: [
      {
        question: "Faut-il déclarer un serveur à l'IPDCP ?",
        answer:
          "Ce sont les traitements de données personnelles hébergés sur le serveur qui se déclarent, selon l'article 6 de la loi n° 2019-014, hors régimes particuliers.",
      },
      {
        question: "Combien de temps l'IPDCP met-elle à répondre à une déclaration ?",
        answer: "La loi prévoit la délivrance d'un récépissé dans un délai d'un mois au plus.",
      },
      {
        question: "Peut-on faire superviser le serveur depuis le Bénin ?",
        answer:
          "La surveillance et la maintenance logicielle se font par un accès chiffré. Vérifiez si cet accès implique un transfert de données personnelles au sens de la loi togolaise.",
      },
    ],
    sources: [
      { label: "Loi n° 2019-014 du 29 octobre 2019, Journal officiel de la République togolaise (copie AFAPDP)", url: "https://www.afapdp.org/wp-content/uploads/2020/02/TOGO-JOS_29_10_2019-64E-ANNEE-N°26-TER.pdf", consultedOn: D },
      { label: "Instance de Protection des Données à Caractère Personnel (IPDCP)", url: "https://ipdcp.tg", consultedOn: D },
      { label: "Autorité de Régulation de la Commande Publique (ARCOP)", url: "https://arcop.tg", consultedOn: D },
    ],
    related: ["afrique-francophone", "", "articles/cahier-des-charges-serveur-local", "pays/senegal"],
  }),

  /* ------------------------------ Sénégal ------------------------------ */
  buildPays({
    slug: "senegal",
    name: "Sénégal",
    inName: "au Sénégal",
    answer:
      "Au Sénégal, les traitements de données personnelles hébergés sur un serveur d'entreprise relèvent de la loi n° 2008-12 du 25 janvier 2008 et de la Commission des Données Personnelles (CDP) : déclaration en principe, autorisation pour certaines données, conditions strictes pour les transferts à l'étranger. Audyxa conçoit et configure le serveur à distance et organise la pose sur place.",
    metaDescription:
      "Serveur local au Sénégal : loi n° 2008-12, déclaration à la CDP, données biométriques, transferts vers un pays tiers, ARCOP. Projet cadré à distance par Audyxa.",
    hero: "serveurRack",
    heroAlt: "Serveur rack avec disques en façade",
    dataBlock: {
      heading: "Données personnelles : la loi n° 2008-12 et la CDP",
      paragraphs: [
        "La loi n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel prévoit, hors exceptions, une déclaration de chaque traitement auprès de la Commission des Données Personnelles (article 18). Certains traitements, par exemple ceux qui portent sur des données génétiques ou biométriques, exigent une autorisation préalable (article 20).",
        "Un projet de refonte de cette loi, qui créerait une nouvelle autorité, a été rapporté par la presse en 2026 ; nous n'avons pas pu confirmer son adoption. Vérifiez le texte en vigueur auprès de la CDP. " + CAVEAT,
      ],
    },
    transferBlock: {
      heading: "Transferts vers un pays tiers",
      paragraphs: [
        "L'article 49 de la loi n'autorise un transfert de données vers un pays tiers que si cet État assure un niveau de protection suffisant de la vie privée, et prévoit que la CDP soit informée avant le transfert. Pour un serveur local, la question se pose surtout pour la sauvegarde hors site et pour la maintenance à distance depuis un autre pays.",
      ],
      bullets: [
        "Conserver le serveur et la sauvegarde principale au Sénégal.",
        "Pour la copie hors site, préférer un second site au Sénégal ou un support emporté, ou vérifier les conditions de l'article 49 avant d'utiliser un cloud étranger.",
        "Si une pointeuse biométrique ou un contrôle d'accès par empreinte est relié au serveur, prévoir la demande d'autorisation.",
      ],
    },
    procurementBlock: {
      heading: "Commande publique",
      paragraphs: [
        "Au Sénégal, l'Autorité de Régulation de la Commande Publique (ARCOP) a remplacé l'ARMP. Les institutions qui achètent une plateforme de gestion on-premise doivent formuler des exigences mesurables : nombre d'utilisateurs, sauvegarde, disponibilité, tests de réception. Notre guide [cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local) en donne la structure.",
      ],
    },
    faq: [
      {
        question: "Une pointeuse biométrique reliée au serveur pose-t-elle problème ?",
        answer:
          "La loi n° 2008-12 soumet les traitements de données biométriques à une autorisation préalable (article 20). Prévoyez la démarche auprès de la CDP avant la mise en service.",
      },
      {
        question: "Peut-on sauvegarder vers un cloud européen ?",
        answer:
          "C'est un transfert vers un pays tiers : il n'est possible que si le pays de destination assure un niveau de protection suffisant, et la CDP doit être informée au préalable (article 49).",
      },
      {
        question: "La loi sur les données a-t-elle changé ?",
        answer:
          "Une refonte était en préparation en 2026 selon la presse. Nous n'avons pas pu confirmer son adoption : vérifiez auprès de la CDP.",
      },
    ],
    sources: [
      { label: "Loi n° 2008-12 du 25 janvier 2008 (texte hébergé par l'OMPI, WIPO Lex)", url: "https://www.wipo.int/wipolex/edocs/lexdocs/laws/fr/sn/sn009fr.pdf", consultedOn: D },
      { label: "Commission des Données Personnelles (CDP)", url: "https://www.cdp.sn", consultedOn: D },
      { label: "Autorité de Régulation de la Commande Publique (ARCOP)", url: "https://www.arcop.sn", consultedOn: D },
    ],
    related: ["afrique-francophone", "pays/cote-divoire", "articles/solutions-sauvegarde-serveur-entreprise", "pays/mali"],
  }),

  /* --------------------------- Côte d'Ivoire --------------------------- */
  buildPays({
    slug: "cote-divoire",
    name: "Côte d'Ivoire",
    inName: "en Côte d'Ivoire",
    answer:
      "En Côte d'Ivoire, la protection des données personnelles relève de la loi n° 2013-450 du 19 juin 2013 et de l'ARTCI, qui rappelle que les transferts de données hors du pays sont soumis à des restrictions et à des garanties particulières. Un serveur local garde les données en Côte d'Ivoire ; Audyxa le conçoit et le configure à distance et organise la pose sur place.",
    metaDescription:
      "Serveur local en Côte d'Ivoire : loi n° 2013-450, rôle de l'ARTCI, restrictions sur les transferts de données, commande publique (ARCOP). Accompagnement Audyxa.",
    hero: "salleServeur",
    heroAlt: "Salle informatique avec serveurs",
    dataBlock: {
      heading: "Données personnelles : la loi n° 2013-450 et l'ARTCI",
      paragraphs: [
        "La loi n° 2013-450 du 19 juin 2013 encadre les données personnelles en Côte d'Ivoire. L'Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire (ARTCI) exerce le rôle d'autorité de protection et dispose d'un portail dédié, autoritedeprotection.ci.",
        "Une version de la loi diffusée par l'Association francophone des autorités de protection des données prévoit une déclaration des traitements, une autorisation préalable pour certaines données et des conditions pour les transferts ; nous n'avons pas pu confirmer la numérotation des articles au Journal officiel. Consultez l'ARTCI pour les formalités applicables à votre cas. " + CAVEAT,
      ],
    },
    transferBlock: {
      heading: "Transferts hors de Côte d'Ivoire",
      paragraphs: [
        "Selon l'ARTCI, les transferts de données personnelles hors de Côte d'Ivoire sont soumis à des restrictions et à des garanties particulières pour assurer un niveau de protection adéquat. Pour une entreprise qui hésite entre un logiciel en ligne hébergé à l'étranger et un serveur dans ses locaux, ce point pèse dans la décision.",
      ],
      table: {
        headers: ["Option", "Données hors du pays ?", "À prévoir"],
        rows: [
          ["Serveur local avec sauvegarde sur site et second site ivoirien", "Non", "Formalités auprès de l'ARTCI selon les traitements"],
          ["Serveur local avec sauvegarde dans un cloud étranger", "Oui, pour la copie", "Vérifier les garanties exigées pour le transfert"],
          ["Logiciel en ligne hébergé à l'étranger", "Oui", "Vérifier les garanties exigées et le contrat"],
        ],
      },
    },
    procurementBlock: {
      heading: "Commande publique",
      paragraphs: [
        "L'Autorité de Régulation de la Commande Publique (ARCOP) a remplacé l'ANRMP, en application de l'ordonnance n° 2025-32 du 15 janvier 2025. Pour un projet de plateforme on-premise, le cahier des charges doit décrire des résultats mesurables plutôt que des marques : voir notre guide [cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local).",
      ],
    },
    faq: [
      {
        question: "Qui contrôle la protection des données en Côte d'Ivoire ?",
        answer: "L'ARTCI, en sa qualité d'autorité de protection des données, avec un portail dédié : autoritedeprotection.ci.",
      },
      {
        question: "Un logiciel de gestion en ligne pose-t-il un problème de transfert ?",
        answer:
          "Si les données sont hébergées hors de Côte d'Ivoire, oui : l'ARTCI indique que ces transferts sont soumis à des restrictions et des garanties particulières.",
      },
      {
        question: "Qui régule les marchés publics ?",
        answer: "L'ARCOP, qui a remplacé l'ANRMP en 2025.",
      },
    ],
    sources: [
      { label: "ARTCI, page Protection des données", url: "https://artci.ci/protection-des-donnees/", consultedOn: D },
      { label: "Portail de l'autorité de protection", url: "https://www.autoritedeprotection.ci", consultedOn: D },
      { label: "ARCOP, missions", url: "https://arcop.ci/presentation/missions/", consultedOn: D },
    ],
    related: ["afrique-francophone", "pays/senegal", "articles/serveur-local-ou-cloud-benin", "pays/burkina-faso"],
  }),

  /* --------------------------- Burkina Faso ---------------------------- */
  buildPays({
    slug: "burkina-faso",
    name: "Burkina Faso",
    inName: "au Burkina Faso",
    answer:
      "Au Burkina Faso, le cadre de la protection des données personnelles est en cours de changement : la presse rapporte l'adoption en août 2026 d'une nouvelle législation et la création de l'ARCOD, qui reprend les missions de l'ancienne CIL. Avant d'installer un serveur qui héberge des données personnelles, vérifiez le texte en vigueur ; Audyxa conçoit et configure le serveur à distance et organise la pose sur place.",
    metaDescription:
      "Serveur local au Burkina Faso : cadre des données personnelles en transition (ARCOD), points à vérifier, commande publique (ARCOP), projet cadré à distance.",
    hero: "petitServeur",
    heroAlt: "Petit serveur et disque de sauvegarde",
    dataBlock: {
      heading: "Un cadre juridique en transition",
      paragraphs: [
        "La loi n° 001-2021/AN du 30 mars 2021 encadrait jusqu'ici la protection des données personnelles. Selon le média Burkina24 (4 août 2026), l'Assemblée législative de transition a adopté une nouvelle législation sur les données personnelles et créé l'ARCOD, autorité chargée à la fois de la régulation de la communication et de la protection des données, qui remplace la CIL. Nous n'avons trouvé ni le texte officiel, ni un site officiel de l'ARCOD à la date de consultation.",
        "Conséquence pratique : ne vous fiez pas à des résumés de l'ancienne loi pour vos formalités. " + CAVEAT,
      ],
    },
    transferBlock: {
      heading: "Préparer un serveur dans ce contexte",
      bullets: [
        "Inventorier les données personnelles qui seront hébergées, pour pouvoir effectuer rapidement les formalités dès que les règles sont confirmées.",
        "Garder le serveur et sa sauvegarde principale dans le pays, ce qui limite les questions de transfert.",
        "Documenter les mesures de sécurité (droits d'accès, chiffrement des sauvegardes, journal des accès), attendues par les lois de protection des données de la région.",
        "Prévoir la procédure en cas d'incident de sécurité.",
      ],
    },
    procurementBlock: {
      heading: "Commande publique",
      paragraphs: [
        "Les marchés publics burkinabè relèvent de l'Autorité de régulation de la commande publique (ARCOP). Pour une plateforme de gestion hébergée sur site, voir notre guide [cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local).",
      ],
    },
    faq: [
      {
        question: "Quelle autorité protège les données au Burkina Faso ?",
        answer:
          "Selon la presse, l'ARCOD a remplacé la CIL en 2026. Nous n'avons pas trouvé de site officiel de l'ARCOD à la date de consultation : vérifiez auprès des services de l'État.",
      },
      {
        question: "La loi n° 001-2021/AN est-elle toujours applicable ?",
        answer:
          "La presse rapporte qu'une nouvelle législation a été adoptée en août 2026. Nous n'avons pas pu consulter le texte officiel ; ne vous fondez pas sur l'ancienne loi sans vérification.",
      },
      {
        question: "Peut-on démarrer le projet de serveur malgré tout ?",
        answer:
          "Oui : le cadrage, le dimensionnement et les mesures de sécurité ne dépendent pas du détail des formalités. Celles-ci doivent être accomplies avant la mise en service.",
      },
    ],
    sources: [
      { label: "Burkina24, « L'ARCOD, nouvelle autorité chargée de la régulation des médias et de la protection des données » (presse)", url: "https://burkina24.com/2026/08/04/burkina-faso-larcod-nouvelle-autorite-chargee-de-la-regulation-des-medias-et-de-la-protection-des-donnees/", consultedOn: D },
      { label: "Autorité de régulation de la commande publique (ARCOP)", url: "https://arcop.bf", consultedOn: D },
    ],
    related: ["afrique-francophone", "pays/niger", "pays/mali", "articles/protection-donnees-serveur-local-benin"],
  }),

  /* ------------------------------- Niger ------------------------------- */
  buildPays({
    slug: "niger",
    name: "Niger",
    inName: "au Niger",
    answer:
      "Au Niger, la protection des données personnelles relève, selon les synthèses juridiques disponibles, de la loi n° 2022-59 du 16 décembre 2022 modifiée en 2023 et d'une Haute Autorité de Protection des Données à caractère Personnel (HAPDP). Nous n'avons pas pu consulter le texte officiel : vérifiez les formalités avant la mise en service. Audyxa conçoit et configure le serveur à distance et organise la pose sur place.",
    metaDescription:
      "Serveur local au Niger : loi n° 2022-59 sur les données personnelles (selon synthèse juridique), HAPDP, transferts, ARCOP. Points à vérifier et projet à distance.",
    hero: "onduleur",
    heroAlt: "Onduleur protégeant un serveur",
    dataBlock: {
      heading: "Données personnelles : ce que l'on sait",
      paragraphs: [
        "D'après la synthèse publiée par le cabinet DLA Piper, la loi n° 2022-59 du 16 décembre 2022, modifiée par la loi n° 2023-31 du 4 juillet 2023, encadre les données personnelles et a remplacé la loi n° 2017-28. Elle confie le contrôle à la HAPDP. La même synthèse indique que les transferts ne sont permis que vers un pays offrant une protection supérieure ou équivalente.",
        "Il s'agit d'une source secondaire : nous n'avons trouvé ni le texte au Journal officiel, ni un site officiel de la HAPDP à la date de consultation. " + CAVEAT,
      ],
    },
    transferBlock: {
      heading: "Électricité et continuité de service",
      paragraphs: [
        "Un serveur local doit être protégé contre les coupures d'électricité. Prévoyez un onduleur dimensionné pour un arrêt propre, des alertes automatiques en cas de défaillance de disque ou de sauvegarde, et une procédure simple pour le référent sur place. La maintenance logicielle se fait ensuite par un accès chiffré.",
      ],
      steps: [
        { title: "Onduleur et arrêt automatique", text: "Le serveur s'arrête proprement avant l'épuisement de la batterie." },
        { title: "Alertes", text: "Messages automatiques en cas de disque défaillant ou de sauvegarde échouée." },
        { title: "Référent formé", text: "Une personne sur place sait redémarrer le serveur et vérifier les voyants." },
      ],
    },
    procurementBlock: {
      heading: "Commande publique",
      paragraphs: [
        "Les marchés publics nigériens relèvent de l'Autorité de Régulation de la Commande Publique (ARCOP). Pour une plateforme on-premise, voir notre guide [cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local).",
      ],
    },
    faq: [
      {
        question: "Quelle loi s'applique aux données personnelles au Niger ?",
        answer:
          "Selon la synthèse de DLA Piper, la loi n° 2022-59 du 16 décembre 2022, modifiée en 2023. Nous n'avons pas pu consulter le texte officiel : confirmez auprès des autorités.",
      },
      {
        question: "Les données peuvent-elles être sauvegardées à l'étranger ?",
        answer:
          "La synthèse disponible indique que les transferts ne sont permis que vers un pays offrant une protection supérieure ou équivalente. Vérifiez les conditions exactes avant d'envoyer une sauvegarde hors du pays.",
      },
      {
        question: "Comment se passe la maintenance à distance ?",
        answer: "Par un accès chiffré au serveur, des alertes automatiques et des vérifications planifiées des sauvegardes.",
      },
    ],
    sources: [
      { label: "DLA Piper, Data Protection Laws of the World, Niger (synthèse d'un cabinet d'avocats, source non officielle)", url: "https://www.dlapiperdataprotection.com/index.html?c=NE&t=law", consultedOn: D },
      { label: "Autorité de Régulation de la Commande Publique (ARCOP)", url: "https://arcop.ne/", consultedOn: D },
    ],
    related: ["afrique-francophone", "pays/burkina-faso", "pays/mali", "articles/solutions-sauvegarde-serveur-entreprise"],
  }),

  /* -------------------------------- Mali ------------------------------- */
  buildPays({
    slug: "mali",
    name: "Mali",
    inName: "au Mali",
    answer:
      "Au Mali, les données personnelles sont protégées par la loi n° 2013-015 du 21 mai 2013, modifiée par la loi n° 2017-070 du 18 décembre 2017, sous le contrôle d'une autorité de protection des données (APDP). Avant d'héberger des données personnelles sur un serveur, renseignez-vous auprès de cette autorité ; Audyxa conçoit et configure le serveur à distance et organise la pose sur place.",
    metaDescription:
      "Serveur local au Mali : loi n° 2013-015 modifiée en 2017, autorité de protection des données, marchés publics (ARMDS), NAS ou serveur. Cadrage à distance.",
    hero: "nas",
    heroAlt: "NAS de stockage réseau",
    dataBlock: {
      heading: "Données personnelles : la loi n° 2013-015",
      paragraphs: [
        "La loi n° 2013-015 du 21 mai 2013 portant protection des données à caractère personnel en République du Mali a été modifiée par la loi n° 2017-070 du 18 décembre 2017, publiée au Journal officiel. Un site au nom de l'Autorité de Protection des Données à caractère Personnel (apdp.ml) est en ligne.",
        "Nous n'avons pas pu lire, à la date de consultation, les articles détaillant les formalités et les transferts. Interrogez l'autorité sur les démarches applicables à vos traitements. " + CAVEAT,
      ],
    },
    transferBlock: {
      heading: "Un NAS ou un serveur ?",
      paragraphs: [
        "Pour une petite structure qui veut d'abord sécuriser ses fichiers, un NAS professionnel peut suffire : partage de dossiers, droits par utilisateur, sauvegarde des postes. Un serveur devient nécessaire quand un logiciel de gestion exige Windows Server ou une base de données dédiée. Voir notre [top 10 des serveurs et NAS pour PME](/serveur-local/articles/meilleurs-serveurs-pme).",
      ],
      table: {
        headers: ["Besoin", "NAS professionnel", "Serveur"],
        rows: [
          ["Partage de fichiers et sauvegarde", "Adapté", "Adapté"],
          ["Logiciel de gestion sous Windows Server", "Non adapté", "Adapté"],
          ["Base de données de plusieurs applications", "Limité", "Adapté"],
          ["Budget de départ réduit", "Plutôt oui", "Plus élevé"],
        ],
      },
    },
    procurementBlock: {
      heading: "Marchés publics",
      paragraphs: [
        "Au Mali, les marchés publics relèvent de l'Autorité de Régulation des Marchés Publics et des Délégations de Service Public (ARMDS). Pour un projet de plateforme on-premise, voir notre guide [cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local).",
      ],
    },
    faq: [
      {
        question: "Quelle loi protège les données personnelles au Mali ?",
        answer: "La loi n° 2013-015 du 21 mai 2013, modifiée par la loi n° 2017-070 du 18 décembre 2017.",
      },
      {
        question: "Qui régule les marchés publics au Mali ?",
        answer: "L'Autorité de Régulation des Marchés Publics et des Délégations de Service Public (ARMDS).",
      },
      {
        question: "Un NAS suffit-il pour commencer ?",
        answer:
          "Pour le partage de fichiers et la sauvegarde, souvent oui. Pour un logiciel de gestion qui exige un serveur Windows ou une base de données, il faut un serveur.",
      },
    ],
    sources: [
      { label: "Journal officiel du Mali n° 2017-53 (loi n° 2017-070), Secrétariat général du Gouvernement", url: "https://sgg-mali.ml/JO/2017/mali-jo-2017-53.pdf", consultedOn: D },
      { label: "Autorité de Protection des Données à caractère Personnel (site apdp.ml)", url: "https://www.apdp.ml/", consultedOn: D },
      { label: "ARMDS", url: "https://www.armds.ml/", consultedOn: D },
    ],
    related: ["afrique-francophone", "pays/senegal", "articles/meilleurs-serveurs-pme", "pays/niger"],
  }),

  /* ------------------------------ Cameroun ----------------------------- */
  buildPays({
    slug: "cameroun",
    name: "Cameroun",
    inName: "au Cameroun",
    answer:
      "Au Cameroun, la loi n° 2024/017 du 23 décembre 2024 sur la protection des données à caractère personnel, entrée en vigueur en juin 2026 selon la presse, soumet tout transfert de données vers un pays étranger à une autorisation préalable de l'autorité de protection. Un serveur local au Cameroun limite ces transferts ; Audyxa le conçoit et le configure à distance et organise la pose sur place.",
    metaDescription:
      "Serveur local au Cameroun : loi n° 2024/017 sur les données personnelles, autorisation préalable des transferts à l'étranger, ARMP. Points à vérifier et projet.",
    hero: "cablage",
    heroAlt: "Câblage réseau dans une baie",
    dataBlock: {
      heading: "Une loi récente sur les données personnelles",
      paragraphs: [
        "Le Cameroun s'est doté de la loi n° 2024/017 du 23 décembre 2024 portant protection des données à caractère personnel, qui crée une autorité de protection présentée comme un organisme public indépendant. Selon le média Digital Business Africa, la loi est entrée en vigueur le 23 juin 2026, après un délai de grâce de 18 mois. Son décret d'application n'était pas encore adopté selon la synthèse de DLA Piper.",
        "Ces informations proviennent de la presse et d'une synthèse juridique ; nous n'avons pas consulté le texte officiel. " + CAVEAT,
      ],
    },
    transferBlock: {
      heading: "Transferts à l'étranger : un point décisif",
      paragraphs: [
        "D'après ces sources, tout transfert de données personnelles vers un pays étranger exige une autorisation préalable de l'autorité, et le transfert sans autorisation constitue une infraction. Pour une entreprise camerounaise, cela renforce l'intérêt d'héberger les données et leurs sauvegardes dans le pays.",
      ],
      bullets: [
        "Serveur et sauvegarde locale dans vos locaux.",
        "Copie hors site dans un second site au Cameroun, ou support chiffré emporté.",
        "Avant tout service en ligne hébergé à l'étranger (cloud, logiciel en ligne, sauvegarde externalisée), vérifier la procédure d'autorisation.",
      ],
    },
    procurementBlock: {
      heading: "Marchés publics",
      paragraphs: [
        "Au Cameroun, l'Agence de Régulation des Marchés Publics (ARMP) intervient dans la régulation de la commande publique. Pour une plateforme de gestion hébergée sur site, voir notre guide [cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local).",
      ],
    },
    faq: [
      {
        question: "Peut-on sauvegarder les données d'une entreprise camerounaise dans un cloud étranger ?",
        answer:
          "Selon les sources disponibles, tout transfert vers un pays étranger exige une autorisation préalable de l'autorité de protection. Vérifiez la procédure avant de mettre en place ce type de sauvegarde.",
      },
      {
        question: "La loi est-elle déjà applicable ?",
        answer:
          "Selon la presse, elle est entrée en vigueur le 23 juin 2026. Son décret d'application n'était pas encore adopté selon la synthèse de DLA Piper.",
      },
      {
        question: "Quel est l'intérêt d'un serveur local au Cameroun ?",
        answer:
          "Garder les données et les sauvegardes dans le pays limite les transferts soumis à autorisation, et permet de travailler sur le réseau interne même sans internet.",
      },
    ],
    sources: [
      { label: "Digital Business Africa, « Cameroun : l'Autorité de protection des données à caractère personnel créée » (presse)", url: "https://www.digitalbusiness.africa/cameroun-lautorite-de-protection-des-donnees-a-caractere-personnel-creee/", consultedOn: D },
      { label: "DLA Piper, Data Protection Laws of the World, Cameroun (synthèse d'un cabinet d'avocats, source non officielle)", url: "https://www.dlapiperdataprotection.com/index.html?c=CM&t=law", consultedOn: D },
      { label: "Agence de Régulation des Marchés Publics (ARMP)", url: "https://www.armp.cm/", consultedOn: D },
    ],
    related: ["afrique-francophone", "pays/gabon", "articles/serveur-local-ou-cloud-benin", "articles/solutions-sauvegarde-serveur-entreprise"],
  }),

  /* ------------------------------- Gabon ------------------------------- */
  buildPays({
    slug: "gabon",
    name: "Gabon",
    inName: "au Gabon",
    answer:
      "Au Gabon, la loi n° 025/2023 du 12 juillet 2023 a créé l'APDPVP, autorité de protection des données, et soumet tout transfert de données personnelles vers un autre État à son autorisation (article 171). Un serveur local garde les données au Gabon ; Audyxa le conçoit et le configure à distance et organise la pose sur place.",
    metaDescription:
      "Serveur local au Gabon : loi n° 025/2023, APDPVP, autorisation des transferts vers un autre État, rôle du délégué à la protection des données. Projet Audyxa.",
    hero: "switch",
    heroAlt: "Switch réseau et câbles",
    dataBlock: {
      heading: "Données personnelles : la loi n° 025/2023 et l'APDPVP",
      paragraphs: [
        "La loi n° 025/2023 du 12 juillet 2023 a modifié la loi n° 001/2011 du 25 septembre 2011 relative à la protection des données à caractère personnel. Elle crée l'Autorité pour la Protection des Données Personnelles et de la Vie Privée (APDPVP), qui remplace l'ancienne commission nationale. L'APDPVP publie les textes et ses décisions sur son site.",
        "Un responsable de traitement qui a désigné un délégué à la protection des données est dispensé des formalités préalables prévues aux articles 78 et 79, sauf s'il envisage un transfert vers un autre État. " + CAVEAT,
      ],
    },
    transferBlock: {
      heading: "Transferts vers un autre État : autorisation de l'APDPVP",
      paragraphs: [
        "L'article 171 de la loi est explicite : un responsable de traitement ne peut transférer des données personnelles vers un autre État que sur autorisation de l'APDPVP. Cette règle s'applique même lorsqu'un délégué à la protection des données a été désigné. Elle concerne une sauvegarde envoyée dans un cloud étranger comme un logiciel en ligne hébergé hors du Gabon.",
      ],
      table: {
        headers: ["Situation", "Formalités préalables", "Transfert"],
        rows: [
          ["Sans délégué, données au Gabon", "Selon les articles 78 et 79", "Aucun"],
          ["Avec délégué, données au Gabon", "Dispense", "Aucun"],
          ["Sauvegarde ou logiciel hébergé à l'étranger", "Selon le cas", "Autorisation de l'APDPVP (article 171)"],
        ],
      },
    },
    procurementBlock: {
      heading: "Marchés publics",
      paragraphs: [
        "Pour les marchés publics gabonais, renseignez-vous auprès de l'autorité contractante sur l'organisme de régulation compétent : nous n'avons pas trouvé de site officiel répondant à la date de consultation. Pour la partie technique d'un dossier, voir notre guide [cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local).",
      ],
    },
    faq: [
      {
        question: "Faut-il une autorisation pour sauvegarder des données hors du Gabon ?",
        answer:
          "Oui : selon l'article 171 de la loi n° 025/2023, un transfert de données personnelles vers un autre État nécessite l'autorisation de l'APDPVP.",
      },
      {
        question: "Désigner un délégué à la protection des données dispense-t-il de formalités ?",
        answer:
          "Oui pour les formalités préalables des articles 78 et 79, sauf en cas de transfert envisagé vers un autre État.",
      },
      {
        question: "Quelle autorité contrôle les données personnelles au Gabon ?",
        answer: "L'Autorité pour la Protection des Données Personnelles et de la Vie Privée (APDPVP), créée par la loi de 2023.",
      },
    ],
    sources: [
      { label: "Loi n° 025/2023 du 12 juillet 2023, extrait du Journal officiel (copie AFAPDP)", url: "https://www.afapdp.org/wp-content/uploads/2023/12/Gabon-Loi-025-2023-du-12-juillet-2023-portant-modification-de-la-loi-001-2011-du-25-septembre-relative-a-la-protection-des-donnees-a-caractere-personnel.pdf", consultedOn: D },
      { label: "APDPVP, textes et décisions", url: "https://www.apdpvp.ga/textes-et-decisions/", consultedOn: D },
    ],
    related: ["afrique-francophone", "pays/cameroun", "articles/protection-donnees-serveur-local-benin", "articles/cahier-des-charges-serveur-local"],
  }),
];
