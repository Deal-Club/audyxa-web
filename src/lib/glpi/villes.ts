import type { SLBlock, SLPage, SLSource } from "@/lib/serveur-local/types";
import type { SLImageKey } from "@/lib/serveur-local/images";
import type { GlpiImageKey } from "./images";
import { CONSULTED, DEMARCHE_STEPS, SRC, glpiPage } from "./build";
import { partenaireBlock } from "./pilier";

interface VilleInput {
  slug: string;
  name: string;
  answer: string;
  metaDescription: string;
  hero: SLImageKey | GlpiImageKey;
  heroAlt?: string;
  probleme: string[];
  angle: SLBlock;
  presence: string[];
  faq: { question: string; answer: string }[];
  sources: SLSource[];
  related: string[];
}

function ville(p: VilleInput): SLPage {
  return glpiPage({
    path: p.slug,
    kind: "ville",
    title: `Intégrateur GLPI à ${p.name}`,
    seoTitle: `Intégrateur GLPI à ${p.name} | Audyxa`,
    metaDescription: p.metaDescription,
    navLabel: p.name,
    answer: p.answer,
    hero: p.hero,
    heroAlt: p.heroAlt,
    blocks: [
      { heading: "Le problème", paragraphs: p.probleme },
      p.angle,
      { heading: `Comment nous travaillons avec une organisation de ${p.name}`, paragraphs: p.presence },
      { heading: "Notre démarche", steps: DEMARCHE_STEPS },
      ...partenaireBlock,
      {
        heading: "Ce que vous recevez",
        bullets: [
          "Un périmètre écrit et validé avant toute installation.",
          "Une instance GLPI paramétrée et documentée.",
          "Une formation sur vos cas réels et un support convenu par écrit.",
        ],
      },
    ],
    faq: p.faq,
    sources: p.sources,
    related: p.related,
    areaServed: [p.name, "Bénin"],
  });
}

const SRC_ELEARN: SLSource = { label: "WeAreTech Africa, « Le Bénin investit dans l'e-learning pour moderniser l'enseignement supérieur » (presse, 3 juillet 2026)", url: "https://www.wearetech.africa/fr/fils/actualites/tech/le-benin-investit-dans-l-e-learning-pour-moderniser-l-enseignement-superieur", consultedOn: CONSULTED };
const SRC_GUCE: SLSource = { label: "Portail GUCE Bénin : le guichet unique du commerce extérieur", url: "https://guce.gouv.bj/en/custom-pages/the-national-single-window-for-foreign-trade-in-benin", consultedOn: CONSULTED };
const SRC_RSSI: SLSource = { label: "gouv.bj : deuxième Conférence des RSSI, 25 juin 2026, Cotonou", url: "https://www.gouv.bj/article/3560/deuxieme-conference-rssi-ministre-mahuna-akplogan-pose-securite-numerique-coeur-ambition-etat-augmente/", consultedOn: CONSULTED };

const PRESENCE_REMOTE =
  "Le cadrage, le paramétrage, la formation en ligne et le support se font à distance. Une visite sur place est possible pour le déploiement de l'agent d'inventaire ou une formation en salle, à convenir avec vous.";

export const GLPI_VILLES: SLPage[] = [
  ville({
    slug: "cotonou",
    name: "Cotonou",
    answer:
      "À Cotonou, où se trouvent beaucoup d'entreprises du commerce, de la logistique et des services, Audyxa installe et paramètre GLPI : helpdesk, inventaire, contrats. Pour les opérateurs du commerce extérieur, nous traitons les postes dépendants du guichet unique du GUCE comme des actifs critiques à suivre en priorité.",
    metaDescription:
      "Intégrateur GLPI à Cotonou : helpdesk, inventaire automatique, contrats, postes critiques pour le commerce extérieur. Installation, formation et support Audyxa.",
    hero: "gCotonou",
    probleme: [
      "Une entreprise de Cotonou qui compte plusieurs sites ou une activité continue ne peut pas laisser un poste critique en panne sans le savoir. Le suivi des incidents et du matériel se perd vite quand il passe par la messagerie.",
    ],
    angle: {
      heading: "L'angle de Cotonou : commerce extérieur et postes critiques",
      paragraphs: [
        "Le Guichet unique du commerce extérieur (GUCE) du Bénin, lancé en 2018, est un portail transactionnel unique reliant ministères, douanes et opérateurs. Pour un opérateur de Cotonou qui effectue ses démarches par ce portail, les postes de déclaration sont critiques.",
        "Nous les repérons dans GLPI comme actifs prioritaires, avec un SLA plus court que les autres demandes, selon ce que vous décidez. Pour la logistique, voir aussi [GLPI pour l'industrie et la logistique](/glpi/secteurs/industrie-logistique).",
        "La deuxième Conférence des RSSI a eu lieu à Cotonou le 25 juin 2026, organisée par l'ASIN : la sécurité des systèmes d'information est un sujet actif dans les administrations, ce qui concerne [les administrations](/glpi/secteurs/administrations) de la ville.",
      ],
    },
    presence: [
      "Nous n'avons pas de bureau à Cotonou. " + PRESENCE_REMOTE,
    ],
    faq: [
      { question: "Avez-vous un bureau à Cotonou ?", answer: "Non. Nous travaillons à distance et nous déplaçons à Cotonou quand le projet l'exige, selon ce qui est convenu au devis." },
      { question: "Combien de temps pour installer GLPI à Cotonou ?", answer: "La durée dépend du périmètre et des données à reprendre, pas de la ville. Nous la précisons après le cadrage." },
      { question: "Pouvez-vous suivre plusieurs sites à Cotonou ?", answer: "Oui, avec des entités et des emplacements par site dans une même instance GLPI." },
    ],
    sources: [SRC_GUCE, SRC_RSSI, SRC.entities, SRC.slaOla],
    related: ["", "helpdesk", "secteurs/industrie-logistique", "secteurs/administrations"],
  }),

  ville({
    slug: "abomey-calavi",
    name: "Abomey-Calavi",
    answer:
      "À Abomey-Calavi, ville universitaire où est basé le fondateur d'Audyxa, nous installons GLPI pour les établissements d'enseignement et les entreprises : inventaire des salles informatiques, tickets de support, suivi des licences. L'accompagnement peut se faire sur place comme à distance, sans déplacement lointain.",
    metaDescription:
      "Intégrateur GLPI à Abomey-Calavi : parc des salles informatiques, support enseignants, licences. Installation, formation et support Audyxa, fondateur basé sur place.",
    hero: "gEcole",
    probleme: [
      "Un établissement ou une entreprise d'Abomey-Calavi qui gère des salles informatiques et des postes administratifs a besoin de savoir ce qui est installé, ce qui tombe en panne et ce qui doit être renouvelé.",
    ],
    angle: {
      heading: "L'angle d'Abomey-Calavi : établissements d'enseignement",
      paragraphs: [
        "Selon WeAreTech Africa (3 juillet 2026), l'enseignement à distance dans les universités publiques doit débuter avec l'année académique 2026-2027, en commençant par Abomey-Calavi, Parakou, l'UNSTIM et l'Université nationale d'agriculture. Cette information vient d'un média spécialisé et reste à vérifier.",
        "Des amphithéâtres connectés et des studios d'enseignement supposent un parc d'équipements à inventorier et à maintenir. Nous ne participons à aucun de ces projets et ne prétendons pas les équiper : GLPI sert à suivre le matériel d'un établissement, quel qu'en soit l'installateur.",
        "Voir aussi [GLPI pour les écoles et universités](/glpi/secteurs/ecoles-universites).",
      ],
    },
    presence: [
      "Le fondateur d'Audyxa est basé à Abomey-Calavi. Nous n'y avons pas de bureau ouvert au public, mais une rencontre pour le cadrage ou la formation est plus simple à organiser qu'ailleurs. " + PRESENCE_REMOTE,
    ],
    faq: [
      { question: "Avez-vous un bureau à Abomey-Calavi ?", answer: "Notre fondateur y est basé, mais nous n'affichons pas de bureau ouvert au public. Les rendez-vous se prennent à l'avance." },
      { question: "GLPI convient-il à une université ?", answer: "Oui pour le parc, les tickets de support et les licences, avec des entités par composante. Il ne remplace pas un logiciel de gestion scolaire." },
      { question: "Travaillez-vous avec l'Université d'Abomey-Calavi ?", answer: "Nous n'affichons aucune référence. La question est ouverte à chaque établissement qui nous contacte." },
    ],
    sources: [SRC_ELEARN, SRC.entities, SRC.assets],
    related: ["", "secteurs/ecoles-universites", "formation", "inventaire"],
  }),

  ville({
    slug: "porto-novo",
    name: "Porto-Novo",
    answer:
      "Porto-Novo, capitale du Bénin, concentre des services de l'administration. Audyxa y propose GLPI pour les organisations publiques et parapubliques : inventaire du parc, guichet de tickets, suivi des licences. Nous n'avons ni bureau ni référence à Porto-Novo : l'accompagnement se fait à distance, avec déplacements possibles.",
    metaDescription:
      "Intégrateur GLPI à Porto-Novo : parc informatique des administrations, tickets de support, licences et contrats. Cadrage, formation et support Audyxa sur devis.",
    hero: "gAdministration",
    probleme: [
      "Les directions d'une administration ont chacune leur matériel et leurs habitudes. Sans inventaire commun, le renouvellement du parc se décide sans vue d'ensemble.",
    ],
    angle: {
      heading: "L'angle de Porto-Novo : la capitale et ses administrations",
      paragraphs: [
        "Porto-Novo est la capitale du Bénin. Pour des directions ministérielles ou des organismes publics, l'enjeu de GLPI est organisationnel : un guichet de support unique, un inventaire par direction, une traçabilité des changements.",
        "Le contexte réglementaire, tel que nous avons pu le documenter, est détaillé sur la page [GLPI pour les administrations](/glpi/secteurs/administrations) : politique de sécurité de l'État citée par la presse, avec ses réserves de vérification.",
        "GLPI en serveur local garde les données sur votre site : voir [l'installation sur serveur local](/glpi/installation-serveur-local).",
      ],
    },
    presence: [
      "Nous n'avons pas de bureau à Porto-Novo et n'y revendiquons aucune référence. " + PRESENCE_REMOTE,
    ],
    faq: [
      { question: "Pouvez-vous intervenir dans une administration publique ?", answer: "Oui, dans le cadre d'un devis ou d'une procédure de commande que vous nous indiquez. Nous ne présentons aucune référence dans le secteur public." },
      { question: "Où seront stockées nos données ?", answer: "Sur votre serveur local si vous le choisissez, ou chez un hébergeur dont le lieu est à préciser." },
      { question: "Faites-vous des déplacements à Porto-Novo ?", answer: "Oui, quand le projet l'exige. Les conditions sont fixées au devis." },
    ],
    sources: [SRC.entities, SRC.prereq, SRC.tickets],
    related: ["", "secteurs/administrations", "installation-serveur-local", "support"],
  }),

  ville({
    slug: "parakou",
    name: "Parakou",
    answer:
      "À Parakou, plus loin de la capitale économique, un accompagnement GLPI à distance évite les déplacements : cadrage en visioconférence, déploiement de l'inventaire, formation en ligne. L'université de Parakou figure parmi celles où l'enseignement à distance doit débuter en 2026-2027, selon un média. Aucun bureau ni référence à Parakou.",
    metaDescription:
      "Intégrateur GLPI à Parakou : accompagnement à distance, inventaire du parc, tickets, formation en ligne pour le nord du Bénin. Audyxa sur devis.",
    hero: "gUniversite",
    probleme: [
      "Une organisation éloignée du sud du pays supporte mal les allers-retours pour chaque intervention. Le besoin est un outil de support accessible partout, avec peu de déplacements.",
    ],
    angle: {
      heading: "L'angle de Parakou : travailler à distance",
      paragraphs: [
        "GLPI est une application web : l'instance peut être sur un petit serveur local à Parakou ou hébergée ailleurs, et les techniciens y accèdent par navigateur. L'inventaire automatique se déploie par script, sans passer par chaque poste.",
        "Selon WeAreTech Africa (3 juillet 2026), l'enseignement à distance doit débuter avec l'année académique 2026-2027 en commençant par Abomey-Calavi, Parakou, l'UNSTIM et l'Université nationale d'agriculture ; information de presse, à vérifier. Nous ne participons pas à ce projet.",
        "Pour un petit serveur local, voir notre section [serveur local d'entreprise](/serveur-local).",
      ],
    },
    presence: [
      "Nous n'avons pas de bureau à Parakou. " + PRESENCE_REMOTE + " Les frais de déplacement éventuels sont indiqués au devis.",
    ],
    faq: [
      { question: "Pouvez-vous tout faire à distance ?", answer: "Le paramétrage, la formation en ligne et le support, oui. La pose d'un serveur et le câblage demandent une présence sur place." },
      { question: "Que se passe-t-il si la connexion est coupée ?", answer: "Avec une instance hébergée à l'extérieur, GLPI n'est plus accessible. Avec un serveur local, il reste accessible dans votre réseau. Nous évaluons votre connexion avant de choisir." },
      { question: "Travaillez-vous avec l'Université de Parakou ?", answer: "Nous n'affichons aucune référence à Parakou." },
    ],
    sources: [SRC_ELEARN, SRC.agentInstall, SRC.prereq],
    related: ["", "installation-serveur-local", "formation", "secteurs/ecoles-universites"],
  }),
];
