import type { SLBlock, SLPage, SLSource } from "@/lib/serveur-local/types";
import type { SLImageKey } from "@/lib/serveur-local/images";
import { CONSULTED, DEMARCHE_STEPS, SRC, glpiPage } from "./build";

interface PaysInput {
  slug: string;
  name: string;
  inName: string;
  answer: string;
  metaDescription: string;
  hero: SLImageKey;
  heroAlt: string;
  droit: SLBlock;
  faq: { question: string; answer: string }[];
  sources: SLSource[];
}

const CAVEAT = "Ce résumé ne remplace pas un avis juridique : vérifiez auprès de l'autorité compétente.";
const D = CONSULTED;

function pays(p: PaysInput): SLPage {
  return glpiPage({
    path: p.slug,
    kind: "pays",
    title: `Intégrateur GLPI ${p.inName}`,
    seoTitle: `Intégrateur GLPI ${p.inName} | Audyxa`,
    metaDescription: p.metaDescription,
    navLabel: p.name,
    answer: p.answer,
    hero: p.hero,
    heroAlt: p.heroAlt,
    blocks: [
      {
        heading: "Le problème",
        paragraphs: [
          `Une organisation ${p.inName} qui adopte GLPI y stocke des noms, des adresses e-mail, des identifiants et l'historique des demandes du personnel. Ce sont des données personnelles : le lieu d'hébergement et les formalités comptent.`,
        ],
      },
      p.droit,
      {
        heading: "Comment nous intervenons",
        paragraphs: [
          `Audyxa n'a pas de bureau ${p.inName} et n'affiche aucune mission déjà menée sur cette page. Le cadrage, le paramétrage, la formation en ligne et le support se font à distance ; une mission sur place est possible pour une formation en salle ou le déploiement du matériel, à convenir par devis.`,
          "Le choix entre serveur local, cloud de l'éditeur ou hébergement dépend du droit applicable et de votre politique : voir [l'installation sur serveur local](/glpi/installation-serveur-local) et [GLPI Network Cloud](/glpi/glpi-network-cloud).",
        ],
      },
      { heading: "Notre démarche", steps: DEMARCHE_STEPS },
      {
        heading: "Ce que vous recevez",
        bullets: [
          "Un périmètre écrit et validé avant toute installation.",
          "Une instance GLPI paramétrée et documentée.",
          "Une formation en ligne et un support convenu par écrit.",
        ],
      },
    ],
    faq: p.faq,
    sources: [...p.sources, SRC.prereq],
    related: ["", "installation-serveur-local", "glpi-network-cloud", "support"],
    areaServed: [p.name],
  });
}

export const GLPI_PAYS: SLPage[] = [
  pays({
    slug: "togo",
    name: "Togo",
    inName: "au Togo",
    answer:
      "Au Togo, un GLPI qui contient des données personnelles relève de la loi n° 2019-014 du 29 octobre 2019 et de l'IPDCP. Audyxa intervient à distance ou sur mission pour installer, migrer, former et assurer le support. Nous n'avons pas de bureau au Togo et nous vous renvoyons à l'IPDCP pour les formalités.",
    metaDescription:
      "Intégrateur GLPI au Togo : intervention à distance ou sur mission, loi n° 2019-014, déclaration à l'IPDCP. Installation, migration, formation et support Audyxa.",
    hero: "baieRack",
    heroAlt: "Baie de serveurs dans un local technique",
    droit: {
      heading: "Données personnelles : la loi togolaise et l'IPDCP",
      paragraphs: [
        "La loi n° 2019-014 du 29 octobre 2019 encadre les données personnelles au Togo. L'Instance de Protection des Données à Caractère Personnel (IPDCP) en contrôle l'application. Hors régimes particuliers, les traitements font l'objet d'une déclaration auprès de l'IPDCP (article 6), qui délivre un récépissé dans un délai d'un mois au plus.",
        "Pour GLPI, la question se pose pour le fichier des utilisateurs et des tickets, et pour toute sauvegarde ou maintenance depuis l'étranger. " + CAVEAT,
      ],
    },
    faq: [
      { question: "Faut-il déclarer son GLPI à l'IPDCP ?", answer: "Les traitements de données personnelles se déclarent, hors régimes particuliers (article 6 de la loi). Confirmez avec l'IPDCP si votre usage de GLPI entre dans ce cadre." },
      { question: "Avez-vous un bureau à Lomé ?", answer: "Non. Nous intervenons à distance ou sur mission." },
    ],
    sources: [
      { label: "Loi n° 2019-014 du 29 octobre 2019, Journal de la République togolaise (copie AFAPDP)", url: "https://www.afapdp.org/wp-content/uploads/2020/02/TOGO-JOS_29_10_2019-64E-ANNEE-N°26-TER.pdf", consultedOn: D },
      { label: "Instance de Protection des Données à Caractère Personnel (IPDCP)", url: "https://ipdcp.tg", consultedOn: D },
    ],
  }),

  pays({
    slug: "niger",
    name: "Niger",
    inName: "au Niger",
    answer:
      "Au Niger, la loi n° 2022-59 du 16 décembre 2022, selon une synthèse de cabinet d'avocats, encadre les données personnelles sous le contrôle de la HAPDP. Nous n'avons pas pu lire le texte lui-même. Audyxa intervient à distance ou sur mission pour GLPI, sans bureau au Niger.",
    metaDescription:
      "Intégrateur GLPI au Niger : intervention à distance ou sur mission, loi n° 2022-59 selon une synthèse juridique, HAPDP. Installation, formation et support Audyxa.",
    hero: "serveurRack",
    heroAlt: "Façade d'un serveur de stockage en rack garnie de nombreux tiroirs de disques",
    droit: {
      heading: "Données personnelles : points à vérifier",
      paragraphs: [
        "D'après la synthèse publiée par le cabinet DLA Piper, la loi n° 2022-59 du 16 décembre 2022, modifiée par la loi n° 2023-31 du 4 juillet 2023, encadre les données personnelles et a remplacé la loi n° 2017-28. Elle confie le contrôle à la HAPDP, et les transferts ne seraient permis que vers un pays offrant une protection supérieure ou équivalente.",
        "Source secondaire : nous n'avons pas consulté le texte publié au journal de l'État. " + CAVEAT,
      ],
    },
    faq: [
      { question: "Quelle loi s'applique aux données personnelles au Niger ?", answer: "Selon DLA Piper, la loi n° 2022-59 du 16 décembre 2022, modifiée en 2023. Nous n'avons pas pu consulter le texte publié : confirmez auprès des autorités." },
      { question: "Peut-on héberger GLPI hors du Niger ?", answer: "Selon la même synthèse, les transferts sont conditionnés. Un serveur local évite la question ; vérifiez avant de choisir un hébergement à l'étranger." },
    ],
    sources: [
      { label: "DLA Piper, Data Protection Laws of the World, Niger (synthèse d'un cabinet d'avocats, source secondaire)", url: "https://www.dlapiperdataprotection.com/index.html?c=NE&t=law", consultedOn: D },
    ],
  }),

  pays({
    slug: "burkina-faso",
    name: "Burkina Faso",
    inName: "au Burkina Faso",
    answer:
      "Au Burkina Faso, la presse rapporte l'adoption en août 2026 d'une nouvelle législation sur les données personnelles et la création de l'ARCOD, qui remplace la CIL. Nous n'avons pas pu consulter le texte. Audyxa intervient à distance ou sur mission pour GLPI, sans bureau au Burkina Faso.",
    metaDescription:
      "Intégrateur GLPI au Burkina Faso : intervention à distance ou sur mission, cadre des données personnelles en évolution (ARCOD, selon la presse). Sur devis.",
    hero: "nas",
    heroAlt: "Boîtier de stockage réseau NAS à quatre baies de disques",
    droit: {
      heading: "Données personnelles : un cadre en évolution",
      paragraphs: [
        "La loi n° 001-2021/AN du 30 mars 2021 encadrait jusqu'ici les données personnelles. Selon Burkina24 (4 août 2026), l'Assemblée législative de transition a adopté une nouvelle législation et créé l'ARCOD, autorité chargée à la fois de la régulation de la communication et de la protection des données, qui remplace la CIL.",
        "Nous n'avons trouvé ni le texte, ni un site de l'ARCOD à la date de consultation : ne vous fiez pas à des résumés de l'ancienne loi. " + CAVEAT,
      ],
    },
    faq: [
      { question: "La loi de 2021 est-elle toujours applicable ?", answer: "La presse rapporte une nouvelle législation en août 2026. Nous n'avons pas pu consulter le texte : vérifiez auprès des autorités." },
      { question: "Que fait GLPI de mes données ?", answer: "Il stocke les utilisateurs, tickets et inventaires sur l'instance que vous choisissez. Le lieu d'hébergement est votre décision." },
    ],
    sources: [
      { label: "Burkina24, « L'ARCOD, nouvelle autorité chargée de la régulation des médias et de la protection des données » (presse)", url: "https://burkina24.com/2026/08/04/burkina-faso-larcod-nouvelle-autorite-chargee-de-la-regulation-des-medias-et-de-la-protection-des-donnees/", consultedOn: D },
    ],
  }),

  pays({
    slug: "senegal",
    name: "Sénégal",
    inName: "au Sénégal",
    answer:
      "Au Sénégal, la loi n° 2008-12 du 25 janvier 2008 et la Commission des Données Personnelles (CDP) encadrent les traitements : déclaration en principe, autorisation pour certaines données, conditions pour les transferts. Audyxa intervient à distance ou sur mission pour GLPI, sans bureau au Sénégal.",
    metaDescription:
      "Intégrateur GLPI au Sénégal : intervention à distance ou sur mission, loi n° 2008-12, déclaration à la CDP, transferts de données. Audyxa sur devis.",
    hero: "routeur",
    heroAlt: "Routeur Wi-Fi blanc à deux antennes avec voyants allumés",
    droit: {
      heading: "Données personnelles : la loi n° 2008-12 et la CDP",
      paragraphs: [
        "La loi n° 2008-12 prévoit, hors exceptions, une déclaration de chaque traitement auprès de la CDP (article 18) ; certains traitements, par exemple biométriques, exigent une autorisation préalable (article 20). L'article 49 n'autorise un transfert vers un pays tiers que si cet État assure une protection suffisante, et la CDP doit en être informée avant.",
        "Pour GLPI, cela concerne l'hébergement hors du pays et la maintenance depuis l'étranger. Un projet de refonte de la loi a été rapporté par la presse en 2026 ; nous n'avons pas pu confirmer son adoption. " + CAVEAT,
      ],
    },
    faq: [
      { question: "Faut-il déclarer son GLPI à la CDP ?", answer: "Les traitements se déclarent en principe (article 18). Vérifiez avec la CDP si votre usage de GLPI est concerné." },
      { question: "La loi a-t-elle changé ?", answer: "La presse a rapporté un projet de refonte en 2026 ; son adoption n'est pas confirmée. Vérifiez le texte en vigueur." },
    ],
    sources: [
      { label: "Loi n° 2008-12 du 25 janvier 2008 (texte hébergé par l'OMPI, WIPO Lex)", url: "https://www.wipo.int/wipolex/edocs/lexdocs/laws/fr/sn/sn009fr.pdf", consultedOn: D },
      { label: "Commission des Données Personnelles (CDP)", url: "https://www.cdp.sn", consultedOn: D },
    ],
  }),

  pays({
    slug: "cote-divoire",
    name: "Côte d'Ivoire",
    inName: "en Côte d'Ivoire",
    answer:
      "En Côte d'Ivoire, la loi n° 2013-450 du 19 juin 2013 encadre les données personnelles, avec l'ARTCI comme autorité, qui rappelle que les transferts hors du pays sont soumis à des restrictions. Audyxa intervient à distance ou sur mission pour GLPI, sans bureau en Côte d'Ivoire.",
    metaDescription:
      "Intégrateur GLPI en Côte d'Ivoire : intervention à distance ou sur mission, loi n° 2013-450, ARTCI, transferts de données. Installation et support Audyxa sur devis.",
    hero: "cablage",
    heroAlt: "Câbles réseau bleus et verts raccordés aux équipements d'une baie de brassage",
    droit: {
      heading: "Données personnelles : la loi n° 2013-450 et l'ARTCI",
      paragraphs: [
        "La loi n° 2013-450 du 19 juin 2013 encadre les données personnelles. L'ARTCI exerce le rôle d'autorité de protection et dispose d'un portail dédié, autoritedeprotection.ci. Elle rappelle sur sa page que les transferts de données hors du pays sont soumis à des restrictions et à des garanties.",
        "Nous n'avons pas pu confirmer la numérotation des articles : consultez l'ARTCI pour les formalités applicables à votre cas. " + CAVEAT,
      ],
    },
    faq: [
      { question: "Peut-on héberger GLPI hors de Côte d'Ivoire ?", answer: "L'ARTCI indique que les transferts hors du pays sont encadrés. Un serveur local évite la question ; vérifiez avant de choisir un hébergement à l'étranger." },
      { question: "Avez-vous un bureau à Abidjan ?", answer: "Non. Nous intervenons à distance ou sur mission." },
    ],
    sources: [
      { label: "ARTCI, page Protection des données", url: "https://artci.ci/protection-des-donnees/", consultedOn: D },
      { label: "Portail de l'autorité de protection", url: "https://www.autoritedeprotection.ci", consultedOn: D },
    ],
  }),
];
