import type { SLBlock, SLPage } from "@/lib/serveur-local/types";
import { PARTENAIRE_MENTION, PARTENAIRE_SIGNE } from "./config";
import { DEMARCHE_STEPS, SRC, glpiPage } from "./build";

/** Bloc affiché uniquement quand le statut de partenaire est confirmé. */
export const partenaireBlock: SLBlock[] = PARTENAIRE_SIGNE
  ? [
      {
        heading: "Statut auprès de l'éditeur",
        paragraphs: [
          `${PARTENAIRE_MENTION}. Ce statut ouvre notamment la revente des abonnements GLPI Network ; il n'est pas une garantie de résultat et ne remplace pas votre propre validation du périmètre.`,
        ],
      },
    ]
  : [];

export const GLPI_CORE: SLPage[] = [
  glpiPage({
    path: "",
    kind: "hub",
    title: "Intégrateur GLPI au Bénin",
    seoTitle: "Intégrateur GLPI au Bénin | Audyxa",
    metaDescription:
      "Audyxa accompagne votre projet GLPI au Bénin : cadrage, installation sur serveur local ou hébergement, migration, formation et support. Devis sur demande.",
    navLabel: "GLPI",
    answer:
      "Audyxa accompagne les organisations béninoises dans leur projet GLPI : cadrage, installation sur serveur local ou hébergement, migration vers une version récente, formation des équipes et support. GLPI est un logiciel libre de gestion de parc et de helpdesk, distribué sous licence GPL-3.0 et édité par Teclib'.",
    hero: "gPostes",
    blocks: [
      {
        heading: "Le problème : un parc informatique que personne ne voit en entier",
        paragraphs: [
          "Quand les demandes de dépannage arrivent par téléphone, messagerie et couloir, personne ne sait combien de pannes sont en cours ni depuis quand. Le matériel, les licences et les contrats vivent dans des tableurs qui se contredisent. Au moment d'un audit, d'un renouvellement ou d'un changement de direction, il faut tout reconstituer.",
          "GLPI répond à ce besoin avec un seul outil : un guichet de tickets, un inventaire du parc et un suivi des contrats et licences. Le sigle signifie « Gestionnaire Libre de Parc Informatique ».",
        ],
      },
      {
        heading: "Ce que couvre l'offre GLPI d'Audyxa",
        paragraphs: [
          "Chaque brique a sa page : cliquez sur celle qui correspond à votre besoin.",
        ],
        bullets: [
          "[Helpdesk et tickets ITIL](/glpi/helpdesk) : incidents, demandes, SLA et notifications.",
          "[Inventaire automatique avec GLPI Agent](/glpi/inventaire) : postes, imprimantes et équipements réseau.",
          "[Gestion de parc et CMDB](/glpi/parc-cmdb) : actifs, statuts, impacts.",
          "[Catalogue de services et formulaires](/glpi/catalogue-formulaires) : demandes guidées pour les utilisateurs (GLPI 11).",
          "[Licences, contrats et budgets](/glpi/licences-contrats-budgets) : échéances et coûts rattachés.",
          "[GLPI pour les services non informatiques](/glpi/esm) : RH, services généraux, maintenance.",
          "[Installation sur serveur local](/glpi/installation-serveur-local) et [GLPI Network Cloud](/glpi/glpi-network-cloud) : où faire tourner GLPI.",
          "[Migration vers GLPI 11](/glpi/migration-glpi11), [formation](/glpi/formation) et [support](/glpi/support).",
        ],
      },
      {
        heading: "Pourquoi GLPI, et dans quelle version",
        paragraphs: [
          "GLPI est distribué sous licence GNU GPL version 3 : le code est public et il n'y a pas de licence logicielle à acheter pour l'utiliser. Il est édité par Teclib', société française qui a repris la conduite du projet en 2015. GLPI Agent, l'agent d'inventaire, est publié sous licence GPL-2.0.",
          "Au 17 décembre 2026, la dernière version stable publiée sur GitHub est la 12.0.3 (2 décembre 2026) ; la branche 11.0 reste maintenue avec la 11.0.14 à la même date. La 11.0.0 date du 1er octobre 2025 et la 12.0.0 du 7 octobre 2026. Nous vous indiquons la version adaptée à votre contexte lors du cadrage.",
        ],
        table: {
          caption: "Trois manières de faire tourner GLPI (tarifs de l'éditeur relevés le 17 décembre 2026, susceptibles de changer)",
          headers: ["Option", "Qui l'administre", "À retenir"],
          rows: [
            ["Serveur local", "Vous, avec notre accompagnement", "Données sur votre site. Prérequis : PHP, MariaDB ou MySQL, serveur web. Voir [l'installation sur serveur local](/glpi/installation-serveur-local)."],
            ["GLPI Network Cloud public", "Teclib'", "Essai gratuit de 45 jours, puis 19 € HT par mois et par utilisateur selon la grille de l'éditeur."],
            ["GLPI Network Cloud privé", "Teclib'", "21 € HT par mois et par utilisateur, minimum de 25 utilisateurs facturés, selon la grille de l'éditeur."],
            ["Hébergement géré par Audyxa", "Audyxa", "Modalités et tarif établis sur devis selon votre besoin."],
          ],
        },
      },
      {
        heading: "Notre démarche",
        steps: DEMARCHE_STEPS,
      },
      {
        heading: "Ce que vous recevez",
        bullets: [
          "Un périmètre de projet écrit et validé avant toute installation.",
          "Une instance GLPI paramétrée : entités, profils, catégories, règles et notifications.",
          "Une documentation d'exploitation (sauvegarde, mise à jour, accès).",
          "Une session de prise en main pour les techniciens et une pour les utilisateurs.",
        ],
      },
      ...partenaireBlock,
      {
        heading: "Selon votre secteur, votre ville ou votre pays",
        paragraphs: [
          "Secteurs : [administrations](/glpi/secteurs/administrations), [banques et microfinances](/glpi/secteurs/banques-microfinances), [santé](/glpi/secteurs/sante), [écoles et universités](/glpi/secteurs/ecoles-universites), [industrie et logistique](/glpi/secteurs/industrie-logistique), [ONG](/glpi/secteurs/ong).",
          "Villes du Bénin : [Cotonou](/glpi/cotonou), [Abomey-Calavi](/glpi/abomey-calavi), [Porto-Novo](/glpi/porto-novo), [Parakou](/glpi/parakou).",
          "Hors du Bénin, intervention à distance ou sur mission : [Togo](/glpi/togo), [Niger](/glpi/niger), [Burkina Faso](/glpi/burkina-faso), [Sénégal](/glpi/senegal), [Côte d'Ivoire](/glpi/cote-divoire).",
        ],
      },
    ],
    faq: [
      { question: "Qu'est-ce que GLPI ?", answer: "GLPI, « Gestionnaire Libre de Parc Informatique », est un logiciel libre qui réunit un helpdesk à tickets, l'inventaire du parc et le suivi des contrats et licences. Il est publié sous licence GPL-3.0." },
      { question: "GLPI est-il gratuit ?", answer: "Le logiciel est libre et sans licence à acheter. Les coûts viennent du serveur ou de l'hébergement, de l'installation, de la formation et du support. L'éditeur propose en plus des abonnements payants, les offres GLPI Network." },
      { question: "Combien de temps pour installer GLPI ?", answer: "L'installation technique est rapide, mais la durée du projet dépend de ce qu'il faut reprendre (utilisateurs, parc, contrats) et du nombre de sites. Nous l'estimons après le cadrage, jamais avant." },
      { question: "Faut-il choisir GLPI 11 ou GLPI 12 ?", answer: "Au 17 décembre 2026, la 12.0.3 est la dernière version stable et la branche 11.0 reste maintenue. Le choix dépend de vos plugins, de votre serveur (PHP 8.2 pour la 11, PHP 8.3 pour la 12) et de votre calendrier. Nous le tranchons avec vous au cadrage." },
      { question: "Intervenez-vous hors du Bénin ?", answer: "Oui, à distance ou sur mission, au Togo, au Niger, au Burkina Faso, au Sénégal et en Côte d'Ivoire. Les pages pays précisent ce qui se fait à distance et ce qui demande un déplacement. Nous n'avons pas de bureau dans ces pays." },
    ],
    sources: [SRC.repo, SRC.releases, SRC.readme11, SRC.readme12, SRC.aboutUs, SRC.pricing, SRC.agentReleases],
    related: ["helpdesk", "inventaire", "installation-serveur-local", "migration-glpi11"],
    areaServed: ["Bénin"],
  }),
];
