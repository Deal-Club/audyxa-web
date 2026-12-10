import type { SLPage } from "../types";
import { img } from "../images";

const D = "2026-12-09";
const CODE_PDF = "https://apiprod.apdp.bj/storage/f62c427c3ce1321017334e116d297abe/CODE-DU-NUMERIQUE.pdf";

export const ARTICLE_PROTECTION_DONNEES: SLPage = {
  path: "articles/protection-donnees-serveur-local-benin",
  kind: "article",
  title: "Protection des données personnelles et serveur local au Bénin",
  seoTitle: "Protection des données et serveur local au Bénin (APDP)",
  metaDescription:
    "Serveur local et données personnelles au Bénin : Code du numérique, déclaration à l'APDP, transferts hors du pays, sécurité, DPO, sanctions. Sources officielles.",
  navLabel: "Protection des données",
  kicker: "Article",
  answer:
    "Au Bénin, tout traitement de données personnelles relève du Livre V du Code du numérique (loi n° 2017-20 du 20 avril 2018) et du contrôle de l'Autorité de Protection des Données à caractère Personnel (APDP), que les données soient sur un serveur local ou dans le cloud. Le serveur local évite la question du transfert hors du pays, qui demande une autorisation préalable de l'APDP, mais il ne dispense ni des formalités, ni des obligations de sécurité.",
  hero: img("dossiers", "Dossiers confidentiels dans un bureau"),
  blocks: [
    {
      heading: "Le texte de référence",
      paragraphs: [
        "La protection des données personnelles au Bénin est organisée par le Livre cinquième de la loi n° 2017-20 du 20 avril 2018 portant code du numérique (articles 380 et suivants). Ce code a été modifié par la loi n° 2020-35 du 6 janvier 2021, qui touche notamment la composition de l'APDP mais ne change pas les règles de fond présentées ici. Le Bénin a aussi autorisé en 2024 la ratification de la Convention de l'Union africaine sur la cybersécurité et la protection des données à caractère personnel (loi n° 2024-05 du 1er février 2024).",
        "Cet article résume ce que ces textes impliquent pour une organisation qui installe un serveur. Il ne remplace pas un avis juridique : pour un cas précis, consultez l'APDP ou un juriste.",
      ],
    },
    {
      heading: "L'APDP : qui elle est, ce qu'elle fait",
      paragraphs: [
        "L'APDP est une autorité administrative indépendante chargée de veiller à l'application du Livre V et au respect de la vie privée sur le territoire béninois (articles 462 et 463 du code). Selon la présentation de ses missions sur son site, elle recense les fichiers, reçoit les déclarations, autorise les traitements les plus sensibles, instruit les plaintes, contrôle les organisations, y compris la sécurité de leurs systèmes d'information, et peut prononcer des sanctions.",
      ],
    },
    {
      heading: "Les formalités avant de mettre un traitement en service",
      table: {
        caption: "Les régimes prévus par le Code du numérique",
        headers: ["Régime", "Ce qui est concerné", "Articles"],
        rows: [
          ["Déclaration", "Principe général : tout traitement de données personnelles, public ou privé, hors exceptions", "405, 406"],
          ["Autorisation préalable de l'APDP", "Données sensibles, numéro national d'identification, biométrie, interconnexion de fichiers, transfert vers un État tiers, notamment", "407"],
          ["Décret après avis de l'APDP", "Traitements pour le compte de l'État, d'un établissement public, d'une collectivité ou d'un service public", "411"],
          ["Dispense", "Certains traitements courants, comme la comptabilité générale, la paie du personnel ou la gestion des fournisseurs", "408, 410"],
        ],
      },
      paragraphs: [
        "La demande précise notamment les finalités du traitement, les données concernées, les destinataires, la durée de conservation, les mesures de sécurité, le recours éventuel à un sous-traitant et les transferts envisagés hors du Bénin (article 409). L'APDP dispose de 60 jours, prorogeables une fois de 30 jours, pour se prononcer (article 412).",
      ],
    },
    {
      heading: "Serveur local et transfert de données hors du Bénin",
      paragraphs: [
        "C'est le point où le choix d'hébergement compte le plus. Le code n'autorise un transfert vers un État tiers ou une organisation internationale que si la protection y est jugée équivalente, et il exige l'autorisation préalable de l'APDP avant tout transfert effectif (article 391), sauf exceptions prévues à l'article 392, comme le consentement exprès de la personne ou l'exécution d'un contrat.",
        "Héberger ses données sur un serveur situé dans ses locaux au Bénin évite cette procédure pour le stockage principal. Attention toutefois : une sauvegarde envoyée dans un cloud situé à l'étranger, ou un logiciel en ligne hébergé hors du pays, peut constituer un transfert. Vérifiez l'emplacement de chaque copie.",
        "Nous n'avons trouvé aucun texte officiel imposant, de manière générale, l'hébergement des données au Bénin. Le code encadre les transferts ; il ne fixe pas d'obligation de localisation.",
      ],
      image: img("salleServeur", "Serveur installé dans les locaux d'une entreprise"),
    },
    {
      heading: "Les obligations de sécurité, qui s'appliquent aussi au serveur local",
      bullets: [
        "**Confidentialité** des traitements (article 425).",
        "**Mesures techniques et organisationnelles appropriées** contre la destruction, la perte, l'altération, la diffusion ou l'accès non autorisés (article 426). Le code cite par exemple le chiffrement, la pseudonymisation, la capacité à restaurer les données après un incident et des tests réguliers des mesures.",
        "**Notification sans délai** à l'APDP et aux personnes concernées de toute violation de sécurité touchant leurs données (article 427).",
        "**Registre des activités de traitement** (article 435).",
      ],
      paragraphs: [
        "Concrètement, pour un serveur local, cela se traduit par des comptes nominatifs et des droits limités, des mises à jour appliquées, un chiffrement des sauvegardes, une copie hors site, des tests de restauration et un journal des accès. Ce sont les éléments que nous mettons en place lors d'une [installation de serveur local](/serveur-local).",
      ],
    },
    {
      heading: "Le délégué à la protection des données (DPO)",
      paragraphs: [
        "La désignation d'un DPO est obligatoire dans trois cas (article 430) : le traitement est fait par une autorité ou un organisme public ; l'activité de base exige un suivi régulier et systématique des personnes à grande échelle ; ou elle porte à grande échelle sur des données sensibles ou pénales. Dans les autres cas, elle reste facultative. Le DPO peut être un salarié ou un prestataire ; ses coordonnées sont publiées et communiquées à l'APDP.",
      ],
    },
    {
      heading: "Les sanctions",
      paragraphs: [
        "L'APDP peut adresser un avertissement ou une mise en demeure, puis, si elle n'est pas respectée, prononcer une sanction pécuniaire (hors traitements de l'État), ordonner l'arrêt du traitement ou retirer une autorisation (articles 452 à 454). Le plafond de la sanction pécuniaire est de 50 millions de francs CFA au premier manquement ; en cas de récidive dans les cinq ans, il atteint 100 millions de francs CFA ou, pour une entreprise, 5 % du chiffre d'affaires hors taxes dans la limite de 100 millions (article 455). Le code prévoit aussi des sanctions pénales.",
      ],
    },
    {
      heading: "Liste de contrôle pour votre projet de serveur",
      steps: [
        { title: "Inventorier les données", text: "Quelles données personnelles seront sur le serveur, sur qui, et pour quelle finalité ?" },
        { title: "Identifier le régime", text: "Déclaration, autorisation, dispense : vérifiez auprès de l'APDP avant la mise en service." },
        { title: "Localiser chaque copie", text: "Serveur, sauvegarde locale, sauvegarde hors site : où sont-elles physiquement ?" },
        { title: "Sécuriser", text: "Droits d'accès, chiffrement, mises à jour, sauvegarde testée, journal des accès." },
        { title: "Prévoir l'incident", text: "Qui prévient l'APDP et les personnes concernées en cas de violation, et comment ?" },
      ],
    },
    {
      heading: "Et dans les autres pays ?",
      paragraphs: [
        "Les autres pays d'Afrique francophone ont leurs propres lois et autorités. Nos pages pays en donnent les références, par exemple pour le [Togo](/serveur-local/pays/togo), le [Sénégal](/serveur-local/pays/senegal) ou la [Côte d'Ivoire](/serveur-local/pays/cote-divoire). Pour comparer les options d'hébergement, lisez [serveur local ou cloud au Bénin](/serveur-local/articles/serveur-local-ou-cloud-benin). Pour un projet, [demandez un devis](/contact).",
      ],
    },
  ],
  faq: [
    {
      question: "Un serveur installé dans nos locaux doit-il être déclaré à l'APDP ?",
      answer:
        "Ce n'est pas le serveur qui se déclare, mais les traitements de données personnelles qu'il héberge. Le principe est la déclaration (article 405), avec des cas d'autorisation préalable et de dispense. Le lieu d'hébergement ne supprime pas cette obligation.",
    },
    {
      question: "Peut-on sauvegarder nos données dans un cloud à l'étranger ?",
      answer:
        "Un envoi de données personnelles hors du Bénin est un transfert : il suppose une protection équivalente dans le pays de destination et l'autorisation préalable de l'APDP (article 391), sauf exceptions de l'article 392.",
    },
    {
      question: "La loi impose-t-elle d'héberger les données au Bénin ?",
      answer:
        "Nous n'avons trouvé aucun texte officiel imposant une localisation générale des données au Bénin. Le code encadre en revanche strictement les transferts vers l'étranger.",
    },
    {
      question: "Que faire en cas de piratage du serveur ?",
      answer:
        "Le code impose de notifier sans délai l'APDP et les personnes concernées lorsqu'une violation de sécurité touche leurs données (article 427). Préparez cette procédure à l'avance.",
    },
  ],
  sources: [
    { label: "Loi n° 2017-20 du 20 avril 2018 portant code du numérique, Secrétariat général du Gouvernement", url: "https://sgg.gouv.bj/doc/loi-2017-20/", consultedOn: D },
    { label: "Loi n° 2020-35 du 6 janvier 2021 modifiant le code du numérique, Secrétariat général du Gouvernement", url: "https://sgg.gouv.bj/doc/loi-2020-35/", consultedOn: D },
    { label: "Code du numérique, texte publié par l'APDP (PDF)", url: CODE_PDF, consultedOn: D },
    { label: "Site de l'Autorité de Protection des Données à caractère Personnel (APDP)", url: "https://service.apdp.bj/", consultedOn: D },
    { label: "Loi n° 2024-05 du 1er février 2024 (ratification de la Convention de Malabo)", url: "https://sgg.gouv.bj/doc/loi-2024-05/", consultedOn: D },
  ],
  related: ["", "articles/serveur-local-ou-cloud-benin", "articles/solutions-sauvegarde-serveur-entreprise", "benin/porto-novo"],
  updated: D,
};
