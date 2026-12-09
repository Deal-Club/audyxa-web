import type { SLPage } from "../types";
import { img } from "../images";

export const ARTICLE_CAHIER_DES_CHARGES: SLPage = {
  path: "articles/cahier-des-charges-serveur-local",
  kind: "article",
  title: "Rédiger le cahier des charges d'un serveur local",
  seoTitle: "Cahier des charges d'un serveur local : modèle et méthode",
  metaDescription:
    "Comment rédiger le cahier des charges d'un serveur local d'entreprise : besoins, dimensionnement, sauvegarde, sécurité, réception. Structure prête à reprendre.",
  navLabel: "Cahier des charges",
  kicker: "Article",
  answer:
    "Le cahier des charges d'un serveur local décrit vos besoins (utilisateurs, logiciels, données, disponibilité) et les résultats attendus, pas une marque de matériel. Il doit aussi fixer la sauvegarde, la sécurité, la formation, la documentation et les tests de réception, pour que les offres reçues soient comparables.",
  hero: img("dossiers", "Dossier de cahier des charges sur un bureau"),
  blocks: [
    {
      heading: "Pourquoi un cahier des charges, même pour un petit projet",
      paragraphs: [
        "Sans cahier des charges, chaque fournisseur propose sa propre interprétation : l'un chiffre un serveur seul, l'autre ajoute un onduleur, le troisième inclut la sauvegarde et la formation. Les prix ne sont plus comparables et les oublis apparaissent après l'achat.",
        "Un document de quelques pages suffit pour une PME. Pour une institution qui passe par un appel d'offres, il devient la pièce technique du dossier de consultation. Dans les deux cas, la structure est la même.",
      ],
    },
    {
      heading: "La structure type",
      steps: [
        { title: "1. Présentation de l'organisation", text: "Activité, nombre de sites, nombre d'utilisateurs aujourd'hui et prévus à trois ans, personne référente." },
        { title: "2. Existant", text: "Postes, réseau, connexion internet, logiciels utilisés, volume de données actuel, sauvegardes existantes, problèmes constatés." },
        { title: "3. Besoins fonctionnels", text: "Ce que le serveur doit permettre : partage de fichiers, logiciel de gestion, base de données, messagerie interne, accès à distance, impression." },
        { title: "4. Exigences techniques", text: "Performances attendues, capacité de stockage et marge de croissance, redondance des disques, alimentation protégée, compatibilité avec les logiciels." },
        { title: "5. Sauvegarde et reprise", text: "Fréquence, durée de conservation, copie hors site, délai maximal acceptable pour redémarrer après une panne, test de restauration." },
        { title: "6. Sécurité", text: "Comptes nominatifs, droits par service, mots de passe, mises à jour, chiffrement, journalisation, accès à distance chiffré." },
        { title: "7. Prestations", text: "Livraison, installation, migration des données, configuration, formation, documentation, garantie, maintenance." },
        { title: "8. Réception", text: "Liste des tests à réussir avant de valider l'installation et de payer le solde." },
        { title: "9. Format de réponse", text: "Ce que chaque offre doit contenir et dans quel ordre, pour comparer facilement." },
      ],
    },
    {
      heading: "Décrire le besoin, pas le produit",
      paragraphs: [
        "Écrire « un serveur de marque X modèle Y » ferme la porte aux alternatives et, dans un marché public, peut poser problème au regard des règles de mise en concurrence. Décrivez plutôt le résultat : « 25 utilisateurs simultanés sur le logiciel de gestion, 2 To de données utiles avec 50 % de marge, fonctionnement maintenu en cas de panne d'un disque ». Le fournisseur propose ensuite le matériel qui y répond, et vous jugez sa justification.",
      ],
      table: {
        caption: "Exemples de formulation",
        headers: ["À éviter", "À préférer"],
        rows: [
          ["« Un serveur puissant »", "« 25 utilisateurs simultanés sur le logiciel de gestion, temps d'ouverture d'un dossier inférieur à 3 secondes »"],
          ["« Beaucoup de stockage »", "« 2 To de données utiles, croissance estimée de 500 Go par an, marge de 3 ans »"],
          ["« Sauvegarde incluse »", "« Sauvegarde quotidienne automatique, 30 jours d'historique, une copie hors site chiffrée, test de restauration à la réception »"],
          ["« Sécurisé »", "« Comptes nominatifs, droits par service, mises à jour appliquées chaque mois, accès à distance uniquement par VPN »"],
        ],
      },
    },
    {
      heading: "Le dimensionnement : les informations à fournir",
      bullets: [
        "Le nombre d'utilisateurs simultanés, pas seulement le nombre de comptes.",
        "Les logiciels à héberger et leurs prérequis publiés par l'éditeur.",
        "Le volume de données actuel et sa croissance observée sur les dernières années.",
        "Les périodes de pointe (clôture comptable, rentrée scolaire, inventaire).",
        "Le niveau de disponibilité attendu : combien d'heures d'arrêt sont supportables.",
      ],
      paragraphs: [
        "Pour vous faire une idée des gammes de matériel, voir notre sélection de [serveurs et NAS pour PME](/serveur-local/articles/meilleurs-serveurs-pme), dont les caractéristiques sont relevées sur les sites des fabricants.",
      ],
    },
    {
      heading: "L'environnement physique, souvent oublié",
      bullets: [
        "Emplacement du serveur : local fermé à clé, ventilé, à l'abri de la poussière et de l'eau.",
        "Alimentation : onduleur dimensionné pour un arrêt propre, prise de terre vérifiée, éventuellement groupe électrogène.",
        "Climatisation si plusieurs équipements fonctionnent dans un petit local.",
        "Réseau : switch, câblage, armoire de brassage si nécessaire.",
      ],
      image: img("cablage", "Câblage réseau dans une armoire de brassage"),
    },
    {
      heading: "Les tests de réception",
      paragraphs: ["Avant de signer la réception, exigez la démonstration des points suivants :"],
      bullets: [
        "Chaque utilisateur se connecte avec son propre compte et n'accède qu'à ses dossiers.",
        "Le logiciel de gestion fonctionne depuis les postes prévus.",
        "Un fichier supprimé volontairement est restauré depuis la sauvegarde.",
        "Le retrait d'un disque n'interrompt pas le service (si la redondance est prévue).",
        "Une coupure de courant simulée déclenche l'arrêt propre par l'onduleur.",
        "La documentation technique et les accès d'administration sont remis.",
      ],
    },
    {
      heading: "Dans un appel d'offres",
      paragraphs: [
        "Pour une structure soumise aux règles des marchés publics, le cahier des charges technique s'insère dans un dossier dont la forme est fixée par la réglementation de votre pays et par votre autorité contractante. Les critères d'évaluation doivent être annoncés à l'avance. Nos pages pays, comme celle du [Sénégal](/serveur-local/pays/senegal) ou de la [Côte d'Ivoire](/serveur-local/pays/cote-divoire), indiquent les textes de référence.",
        "Nous pouvons vous aider à rédiger la partie technique ou à relire un cahier des charges existant. [Contactez-nous](/contact) avec votre projet, ou consultez notre page [installation de serveur local en entreprise au Bénin](/serveur-local).",
      ],
    },
  ],
  faq: [
    {
      question: "Combien de pages doit faire un cahier des charges de serveur ?",
      answer:
        "Pour une PME, cinq à dix pages suffisent si chaque exigence est précise. La longueur compte moins que la mesurabilité des exigences.",
    },
    {
      question: "Faut-il imposer une marque de serveur ?",
      answer:
        "Non. Décrivez les résultats attendus et laissez les fournisseurs proposer et justifier leur matériel. Cela élargit la concurrence et facilite la comparaison.",
    },
    {
      question: "Que mettre dans la partie maintenance ?",
      answer:
        "La durée de garantie du matériel, le délai d'intervention attendu en cas de panne, les mises à jour incluses, la vérification des sauvegardes et le mode de facturation des interventions hors contrat.",
    },
    {
      question: "Qui doit valider le cahier des charges ?",
      answer:
        "La direction pour le budget et les priorités, les responsables de service pour les besoins fonctionnels, et une personne technique, interne ou externe, pour les exigences.",
    },
  ],
  related: ["", "articles/meilleurs-serveurs-pme", "articles/solutions-sauvegarde-serveur-entreprise", "benin/porto-novo"],
  updated: "2026-12-09",
};
