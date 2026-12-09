import type { SLPage } from "../types";
import { img } from "../images";
import { BACKUP, BACKUP_CRITERES } from "../products-software";

export const ARTICLE_SAUVEGARDE: SLPage = {
  path: "articles/solutions-sauvegarde-serveur-entreprise",
  kind: "article",
  title: "Les 7 meilleures solutions de sauvegarde pour serveur d'entreprise",
  seoTitle: "7 solutions de sauvegarde pour serveur d'entreprise",
  metaDescription:
    "Veeam, Synology Active Backup, Proxmox Backup Server, UrBackup, NAKIVO, Acronis, Windows Server Backup : 7 solutions installables sur site, vérifiées le 9/12/2026.",
  navLabel: "7 solutions de sauvegarde",
  kicker: "Article",
  answer:
    "Sept solutions de sauvegarde s'installent dans vos locaux et conviennent à un serveur d'entreprise : Veeam Backup & Replication, Synology Active Backup for Business, Proxmox Backup Server, UrBackup, NAKIVO Backup & Replication, Acronis Cyber Protect en déploiement local et la sauvegarde intégrée de Windows Server. Quel que soit l'outil, appliquez la règle 3-2-1 et testez régulièrement la restauration.",
  hero: img("sauvegarde", "Disques de sauvegarde pour serveur"),
  blocks: [
    {
      heading: "La règle 3-2-1 avant le choix de l'outil",
      paragraphs: [
        "Un logiciel de sauvegarde ne protège que s'il s'inscrit dans une organisation correcte. La règle 3-2-1 est la référence la plus répandue : trois copies de vos données, sur deux supports différents, dont une hors de vos locaux. Une copie hors ligne ou immuable, que personne ne peut modifier pendant sa durée de conservation, protège en plus contre les rançongiciels qui chiffrent aussi les sauvegardes accessibles.",
        "Un serveur avec deux disques en miroir n'est pas une sauvegarde : une suppression accidentelle ou un rançongiciel touche les deux disques en même temps.",
      ],
      table: {
        caption: "Les trois niveaux de protection",
        headers: ["Copie", "Où", "Protège contre"],
        rows: [
          ["Données en production", "Serveur", "Rien à elle seule"],
          ["Sauvegarde locale", "NAS ou disque dédié dans les locaux", "Suppression, panne de disque, restauration rapide"],
          ["Sauvegarde hors site", "Autre site, support emporté ou cloud chiffré", "Incendie, vol, inondation, rançongiciel"],
        ],
      },
    },
    {
      heading: "Comment cette sélection a été faite",
      paragraphs: [
        "Nous n'avons pas testé ces solutions pour cet article. Chaque information provient du site officiel de l'éditeur ou du projet, consulté le 9 décembre 2026 ; le lien figure sous chaque fiche. Les solutions sont présentées sans ordre de classement.",
        "Critères retenus :",
      ],
      bullets: BACKUP_CRITERES,
    },
    { heading: "Les 7 solutions", products: BACKUP },
    {
      heading: "Quelle solution selon votre situation",
      table: {
        headers: ["Situation", "Pistes"],
        rows: [
          ["Un seul serveur Windows, petit budget", "Sauvegarde Windows Server, UrBackup, avec une copie hors site"],
          ["Un NAS Synology déjà en place", "Synology Active Backup for Business"],
          ["Serveurs virtualisés avec Proxmox VE", "Proxmox Backup Server"],
          ["Machines virtuelles VMware ou Hyper-V", "Veeam Backup & Replication, NAKIVO"],
          ["Sauvegarde et protection contre les menaces dans une même console", "Acronis Cyber Protect"],
        ],
      },
      image: img("nas", "NAS utilisé comme cible de sauvegarde"),
    },
    {
      heading: "Avec une connexion internet limitée",
      paragraphs: [
        "Envoyer chaque nuit une copie complète vers le cloud est irréaliste avec un faible débit. Privilégiez les solutions qui ne transfèrent que les changements (sauvegarde incrémentale) et suppriment les doublons (déduplication). Faites la première copie complète sur un disque transporté physiquement, puis envoyez seulement les différences. À défaut, faites tourner deux disques de sauvegarde, dont un conservé hors des locaux.",
      ],
    },
    {
      heading: "Tester la restauration",
      steps: [
        { title: "Chaque semaine", text: "Vérifier les rapports : toutes les tâches ont-elles réussi ?" },
        { title: "Chaque mois", text: "Restaurer un fichier ou un dossier au hasard et vérifier qu'il s'ouvre." },
        { title: "Chaque trimestre ou semestre", text: "Restaurer un serveur complet sur un autre matériel ou une machine virtuelle, et mesurer le temps nécessaire." },
      ],
    },
    {
      heading: "Se faire accompagner",
      paragraphs: [
        "Nous mettons en place la sauvegarde lors de chaque [installation de serveur local](/serveur-local), y compris la copie hors site et le premier test de restauration documenté. Pour sécuriser un serveur existant, [demandez un devis](/contact). Voir aussi notre guide [cybersécurité des PME : 10 vérifications essentielles](/guides/cybersecurite-pme-10-verifications-essentielles).",
      ],
    },
  ],
  faq: [
    {
      question: "Le RAID remplace-t-il la sauvegarde ?",
      answer:
        "Non. Le RAID permet de continuer à travailler quand un disque tombe en panne, mais il reproduit aussi immédiatement les suppressions et le chiffrement par un rançongiciel.",
    },
    {
      question: "Une sauvegarde dans le cloud suffit-elle ?",
      answer:
        "Elle couvre le risque de sinistre dans vos locaux, mais une restauration complète par internet peut être longue. Gardez aussi une sauvegarde locale pour les restaurations rapides.",
    },
    {
      question: "Combien de temps garder les sauvegardes ?",
      answer:
        "Cela dépend de vos obligations légales et de votre activité. Un historique de plusieurs semaines permet de revenir avant une erreur découverte tardivement ; certaines archives se conservent plusieurs années.",
    },
    {
      question: "Les solutions gratuites sont-elles fiables ?",
      answer:
        "Plusieurs solutions gratuites ou open source sont largement utilisées. La fiabilité dépend surtout de la configuration, de la surveillance des rapports et des tests de restauration.",
    },
  ],
  related: ["", "articles/meilleurs-serveurs-pme", "articles/cahier-des-charges-serveur-local", "benin/cotonou"],
  updated: "2026-12-09",
};
