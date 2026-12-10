import type { SLPage } from "../types";
import { img } from "../images";
import { SOFTWARE, SOFTWARE_CRITERES } from "../products-software";

const pick = (...names: string[]) => SOFTWARE.filter((p) => names.some((n) => p.name.startsWith(n)));

export const ARTICLE_LOGICIELS: SLPage = {
  path: "articles/logiciels-gestion-serveur-local",
  kind: "article",
  title: "Top 10 des logiciels de gestion à héberger sur un serveur local",
  seoTitle: "Top 10 logiciels de gestion à héberger en local",
  metaDescription:
    "Odoo, Dolibarr, ERPNext, Sage 100, EBP, GLPI, Gibbon, Paperless-ngx, Metabase, Nextcloud : 10 logiciels installables sur votre serveur, vérifiés sur les sites officiels.",
  navLabel: "Top 10 logiciels de gestion",
  kicker: "Article",
  answer:
    "Les logiciels de gestion qui s'installent sur un serveur d'entreprise et couvrent les besoins courants d'une PME sont notamment Odoo, Dolibarr et ERPNext (ERP), Sage 100 et EBP (comptabilité et gestion commerciale), GLPI (parc informatique), Gibbon (gestion scolaire), Paperless-ngx (documents), Metabase (tableaux de bord) et Nextcloud (fichiers partagés). Le choix dépend d'abord de vos processus, de vos obligations comptables et des compétences disponibles pour l'administrer.",
  hero: img("bureau", "Poste de travail avec logiciel de gestion"),
  blocks: [
    {
      heading: "Comment cette sélection a été faite",
      paragraphs: [
        "Nous n'avons pas mené de test comparatif de ces logiciels pour cet article. Pour chacun, nous avons vérifié sur le site officiel de l'éditeur ou du projet, le 9 décembre 2026, qu'il peut être installé sur un serveur appartenant à l'entreprise, puis relevé sa licence, ses prérequis et ses fonctions principales. Le lien officiel figure sous chaque fiche. Les logiciels sont regroupés par usage, sans classement.",
        "Critères retenus :",
      ],
      bullets: SOFTWARE_CRITERES,
    },
    {
      heading: "Vue d'ensemble",
      table: {
        caption: "Les 10 logiciels par usage",
        headers: ["Usage", "Logiciels", "Modèle"],
        rows: [
          ["ERP complet (ventes, stock, comptabilité, CRM)", "Odoo, Dolibarr, ERPNext", "Open source ou édition communautaire, éditions payantes selon l'éditeur"],
          ["Comptabilité et gestion commerciale", "Sage 100, EBP", "Licence payante, installation sous Windows"],
          ["Parc informatique et assistance", "GLPI", "Open source"],
          ["Gestion scolaire", "Gibbon", "Open source"],
          ["Documents numérisés", "Paperless-ngx", "Open source"],
          ["Tableaux de bord", "Metabase", "Édition open source gratuite"],
          ["Fichiers partagés et collaboration", "Nextcloud", "Open source, offres entreprise"],
        ],
      },
    },
    { heading: "ERP : gérer toute l'activité dans un seul outil", products: pick("Odoo", "Dolibarr", "ERPNext") },
    {
      heading: "Comptabilité et gestion commerciale",
      paragraphs: [
        "Point d'attention pour l'Afrique francophone : les pages officielles consultées pour Sage 100 et EBP décrivent les versions françaises. Nous n'avons pas pu vérifier sur le site officiel la disponibilité de versions conformes au référentiel comptable SYSCOHADA. Renseignez-vous auprès d'un distributeur agréé dans votre pays avant de choisir.",
      ],
      products: pick("Sage 100", "EBP"),
    },
    { heading: "Outils spécialisés", products: pick("GLPI", "Gibbon", "Paperless-ngx") },
    { heading: "Pilotage et collaboration", products: pick("Metabase", "Nextcloud"), image: img("serveurRack", "Serveur hébergeant des applications de gestion") },
    {
      heading: "Avant d'installer : les questions à se poser",
      bullets: [
        "**Vos processus** : quels services utiliseront l'outil, et pour quelles tâches précises ?",
        "**Vos obligations** : le logiciel produit-il les documents comptables et fiscaux exigés dans votre pays ?",
        "**L'administration** : qui fera les mises à jour, les sauvegardes et le support des utilisateurs ?",
        "**La licence** : l'édition gratuite couvre-t-elle vos besoins, ou faudra-t-il une édition payante ?",
        "**La sortie** : pouvez-vous exporter vos données si vous changez d'outil ?",
      ],
      paragraphs: [
        "Pour Odoo face à d'autres CRM et ERP, voir aussi notre comparatif [Odoo, Zoho ou Salesforce](/comparatifs/odoo-vs-zoho-vs-salesforce). Pour le choix du matériel qui hébergera ces logiciels, voir notre [top 10 des serveurs et NAS pour PME](/serveur-local/articles/meilleurs-serveurs-pme).",
      ],
    },
    {
      heading: "Se faire accompagner",
      paragraphs: [
        "Nous aidons à choisir le logiciel adapté à vos processus, puis nous l'installons sur votre serveur avec la sauvegarde, les droits d'accès et la formation. Voir notre page [installation de serveur local en entreprise au Bénin](/serveur-local) ou [demandez un devis](/contact).",
      ],
    },
  ],
  faq: [
    {
      question: "Odoo peut-il être installé sur un serveur local ?",
      answer:
        "Oui. La documentation officielle d'Odoo propose des installeurs pour Linux et Windows, pour l'édition Community comme pour l'édition Enterprise, avec une base PostgreSQL.",
    },
    {
      question: "Un logiciel open source est-il vraiment gratuit ?",
      answer:
        "La licence est gratuite, mais l'installation, le paramétrage, la formation, la maintenance et l'hébergement ont un coût. Comparez le coût total, pas seulement la licence.",
    },
    {
      question: "Peut-on accéder à ces logiciels depuis l'extérieur du bureau ?",
      answer:
        "Oui, par un accès chiffré (VPN). Nous déconseillons d'exposer directement un logiciel de gestion sur internet sans protection supplémentaire.",
    },
    {
      question: "Quel logiciel pour une école ?",
      answer:
        "Gibbon est une plateforme de gestion scolaire open source installable sur votre serveur. Vérifiez qu'elle couvre vos processus (inscriptions, notes, frais de scolarité) avant de vous engager. Voir notre page [serveur local pour école](/serveur-local/ecole).",
    },
  ],
  related: ["", "articles/meilleurs-serveurs-pme", "articles/solutions-sauvegarde-serveur-entreprise", "cabinet-comptable"],
  updated: "2026-12-09",
};
