import type { SLBlock, SLPage, SLSource, SLTable } from "@/lib/serveur-local/types";
import type { SLImageKey } from "@/lib/serveur-local/images";
import type { GlpiImageKey } from "./images";
import { DEMARCHE_STEPS, SRC, glpiPage } from "./build";

interface SolInput {
  path: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  navLabel: string;
  answer: string;
  hero: SLImageKey | GlpiImageKey;
  heroAlt?: string;
  probleme: string[];
  apportIntro?: string[];
  apport: string[];
  table: SLTable;
  steps?: { title: string; text: string }[];
  livrables: string[];
  extra?: SLBlock[];
  faq: { question: string; answer: string }[];
  sources: SLSource[];
  related: string[];
}

function sol(p: SolInput): SLPage {
  return glpiPage({
    path: p.path,
    kind: "solution",
    title: p.title,
    seoTitle: p.seoTitle,
    metaDescription: p.metaDescription,
    navLabel: p.navLabel,
    answer: p.answer,
    hero: p.hero,
    heroAlt: p.heroAlt,
    blocks: [
      { heading: "Le problème", paragraphs: p.probleme },
      { heading: "Ce que GLPI apporte", paragraphs: p.apportIntro, bullets: p.apport },
      { heading: p.table.caption ? "Comparatif" : "En un coup d'œil", table: p.table },
      ...(p.extra ?? []),
      { heading: "Comment nous procédons", steps: p.steps ?? DEMARCHE_STEPS },
      { heading: "Ce que vous recevez", bullets: p.livrables },
    ],
    faq: p.faq,
    sources: p.sources,
    related: p.related,
    areaServed: ["Bénin"],
  });
}

export const GLPI_SOLUTIONS: SLPage[] = [
  sol({
    path: "helpdesk",
    title: "Helpdesk GLPI : tickets ITIL et SLA",
    seoTitle: "Helpdesk GLPI, tickets ITIL et SLA | Audyxa",
    metaDescription:
      "Mise en place d'un helpdesk GLPI au Bénin : tickets incidents et demandes, SLA et OLA, notifications, base de connaissances. Cadrage et formation par Audyxa.",
    navLabel: "Helpdesk et tickets ITIL",
    answer:
      "Le helpdesk de GLPI centralise les incidents et les demandes dans des tickets suivis de la création à la clôture, avec une priorité calculée à partir de l'urgence et de l'impact, des SLA et des notifications. Audyxa le paramètre avec vous : catégories, règles, délais, et formation des techniciens.",
    hero: "technicien",
    probleme: [
      "Un helpdesk qui fonctionne par appels et messages laisse des demandes sans réponse et n'apporte aucune statistique : qui traite quoi, depuis combien de temps, avec quel retard ?",
    ],
    apport: [
      "Un ticket est de type incident ou demande, et suit les statuts Nouveau, Approbation, En cours (attribué ou planifié), En attente, Résolu et Clos.",
      "La priorité est calculée par une matrice à partir de l'urgence (indiquée par le demandeur) et de l'impact (apprécié par le technicien).",
      "Les SLA (entre le service informatique et ses clients) et les OLA (entre équipes internes) fixent un délai de prise en charge et un délai de résolution, rattachés à un calendrier, avec des niveaux d'escalade.",
      "GLPI gère aussi les problèmes (analyse des causes) et les changements (plan de déploiement, plan de retour arrière).",
      "Les notifications par e-mail ou dans le navigateur préviennent demandeurs et techniciens ; la base de connaissances sert de FAQ interne et publique.",
    ],
    table: {
      caption: "Ticket, problème, changement : qui sert à quoi",
      headers: ["Objet GLPI", "Usage", "Particularité documentée"],
      rows: [
        ["Ticket", "Incident ou demande d'un utilisateur", "Statuts fixes, masquables par profil"],
        ["Problème", "Cause possible de plusieurs incidents", "Onglet d'analyse : impacts, causes, symptômes"],
        ["Changement", "Évolution planifiée du système d'information", "Plan de déploiement, plan de retour arrière, liste de contrôle"],
      ],
    },
    livrables: [
      "Catégories de tickets et règles d'affectation adaptées à votre organisation.",
      "SLA ou OLA paramétrés avec vos horaires, sur la base de délais que vous décidez.",
      "Modèles de notification et premiers articles de base de connaissances.",
      "Formation des techniciens à la prise en charge et à la clôture des tickets.",
    ],
    faq: [
      { question: "GLPI est-il conforme à ITIL ?", answer: "GLPI gère les notions ITIL de ticket, problème, changement, SLA et catégories. Savoir si votre organisation applique ITIL dépend de vos pratiques, pas du seul logiciel. Nous paramétrons ce dont vous avez besoin, sans imposer tout le référentiel." },
      { question: "Peut-on modifier les statuts d'un ticket ?", answer: "La documentation de GLPI indique que les statuts du cycle de vie ne sont ni paramétrables ni modifiables, mais qu'ils peuvent être masqués par profil." },
      { question: "Comment sont calculés les délais de SLA ?", answer: "Un SLA fixe un délai maximal de prise en charge et de résolution, lié à un calendrier. Passer un ticket en attente met le décompte en pause selon la documentation. Les valeurs des délais sont à définir par vous." },
      { question: "Les utilisateurs doivent-ils avoir un compte ?", answer: "Oui, pour suivre leurs tickets. Les comptes peuvent être créés à la main, importés ou liés à un annuaire. Nous le déterminons au cadrage." },
    ],
    sources: [SRC.tickets, SRC.slaOla, SRC.changes, SRC.notif, SRC.kb],
    related: ["catalogue-formulaires", "esm", "formation", "support"],
  }),

  sol({
    path: "inventaire",
    title: "Inventaire automatique avec GLPI Agent",
    seoTitle: "Inventaire automatique GLPI Agent | Audyxa",
    metaDescription:
      "Inventaire automatique du parc informatique avec GLPI Agent : postes Windows, macOS, Linux, imprimantes et réseau. Déploiement et configuration par Audyxa au Bénin.",
    navLabel: "Inventaire GLPI Agent",
    answer:
      "GLPI Agent remonte automatiquement dans GLPI la configuration des postes Windows, macOS et Linux, et peut découvrir les équipements réseau. Audyxa choisit le mode de déploiement adapté à votre parc, configure les tâches d'inventaire et vérifie avec vous que les données remontées sont exploitables.",
    hero: "gInventaire",
    probleme: [
      "Un inventaire saisi à la main est faux dès le lendemain : machines déplacées, composants changés, postes oubliés. Sans inventaire fiable, impossible de planifier un renouvellement ni de savoir quels logiciels sont installés.",
    ],
    apport: [
      "GLPI Agent est le successeur de FusionInventory Agent ; l'inventaire est natif dans GLPI depuis la version 10.",
      "Il fonctionne sous Windows, macOS (Intel et Apple Silicon) et GNU/Linux.",
      "Sous Windows, l'installation se fait en ligne de commande, par winget ou par script pour les grands parcs (stratégie de groupe).",
      "La découverte réseau scanne les réseaux par ARP, ICMP, NetBIOS et SNMP ; l'inventaire réseau relève par SNMP, entre autres, les compteurs d'imprimantes, les VLAN et l'état des ports.",
      "Un inventaire sans agent sur la machine cible est possible avec la tâche d'inventaire distant (remoteinventory).",
      "La version courante de l'agent est la 1.22, publiée le 15 décembre 2026 ; il est sous licence GPL-2.0.",
    ],
    table: {
      headers: ["Tâche de l'agent", "Ce qu'elle remonte", "Protocoles cités par la documentation"],
      rows: [
        ["Inventaire local", "Configuration matérielle et logicielle du poste", "Agent installé sur la machine"],
        ["Découverte réseau", "Équipements présents sur les réseaux IP", "ARP, ICMP, NetBIOS, SNMP"],
        ["Inventaire réseau", "Imprimantes, commutateurs, VLAN, ports", "SNMP"],
        ["Inventaire distant", "Machine sans agent installé", "Tâche remoteinventory"],
      ],
    },
    livrables: [
      "Paquet d'installation de l'agent et procédure de déploiement sur votre parc.",
      "Planification des découvertes réseau sur vos plages d'adresses.",
      "Rapport de contrôle : équipements remontés, doublons, machines manquantes.",
      "Note d'exploitation pour maintenir l'inventaire à jour.",
    ],
    faq: [
      { question: "Faut-il installer un agent sur chaque poste ?", answer: "Pas nécessairement. L'agent est le mode courant, mais l'inventaire distant et la découverte réseau permettent de couvrir des équipements sans agent. Le choix dépend de votre parc." },
      { question: "L'inventaire ralentit-il les postes ?", answer: "Nous n'avons pas de mesure à citer. Les tâches sont planifiées ; nous réglons leur fréquence au déploiement et la validons sur un petit groupe de postes." },
      { question: "Les équipements inconnus sont-ils ajoutés au parc ?", answer: "Les équipements découverts sans gestion par agent ou SNMP sont classés comme équipements non gérés, mis à jour à la main et convertibles en un autre type d'actif." },
      { question: "GLPI Agent est-il compatible avec mon GLPI ?", answer: "L'agent fonctionne avec GLPI côté serveur à partir de la version 10. Nous vérifions la version lors du cadrage." },
    ],
    sources: [SRC.agent, SRC.agentInstall, SRC.agentNd, SRC.agentNi, SRC.agentReleases, SRC.unmanaged],
    related: ["parc-cmdb", "licences-contrats-budgets", "installation-serveur-local"],
  }),

  sol({
    path: "parc-cmdb",
    title: "Gestion de parc et CMDB avec GLPI",
    seoTitle: "Gestion de parc et CMDB avec GLPI | Audyxa",
    metaDescription:
      "Gestion des actifs et base de configuration avec GLPI : statuts, emplacements, analyse d'impact, définitions d'actifs personnalisées. Mise en place par Audyxa.",
    navLabel: "Parc et CMDB",
    answer:
      "GLPI gère les actifs informatiques (ordinateurs, réseau, imprimantes, baies, logiciels) avec statut, emplacement et numéro d'inventaire, et permet d'en dessiner les dépendances par l'analyse d'impact. Audyxa structure votre base d'actifs, définit les statuts adaptés et vous forme à la tenir à jour.",
    hero: "gSalleServeur",
    probleme: [
      "Savoir ce qui est installé est une chose ; savoir ce qui dépend de quoi en est une autre. Quand un serveur tombe, il faut connaître les services touchés. Cette vue d'ensemble manque quand les actifs sont dispersés dans des fichiers.",
    ],
    apportIntro: [
      "Précision sur le vocabulaire : la documentation de GLPI n'a pas de module intitulé « CMDB ». Le dépôt du projet décrit une gestion des actifs et des configurations avec une base de configuration tenue à jour ; nous employons « CMDB » dans ce sens, sans promettre davantage que ce que le logiciel documente.",
    ],
    apport: [
      "Le module Actifs couvre notamment ordinateurs, moniteurs, logiciels, équipements réseau, imprimantes, téléphones, baies et câbles, saisis à la main ou remontés par l'inventaire automatique.",
      "Les statuts (disponible, affecté, mis au rebut...) sont créés selon votre organisation et modifiables par action de masse.",
      "L'analyse d'impact dessine un diagramme des dépendances et des impacts en cas de perte d'un équipement, activable par type d'élément.",
      "Depuis GLPI 11, les définitions d'actifs (ancien plugin Generic Objects) permettent de créer des types d'actifs personnalisés.",
    ],
    table: {
      headers: ["Sujet", "Ce que dit la documentation", "Version"],
      rows: [
        ["Types d'actifs", "Liste étendue, du poste à la baie et au câblage", "Toutes"],
        ["Analyse d'impact", "Diagramme de dépendances par type d'élément", "Voir la documentation de votre version"],
        ["Définitions d'actifs", "Types personnalisés intégrés au noyau", "GLPI 11"],
      ],
    },
    livrables: [
      "Modèle d'actifs : types, statuts, emplacements et champs obligatoires.",
      "Import de votre inventaire existant, avec rapport d'anomalies.",
      "Liens de dépendance saisis pour vos services critiques.",
      "Guide interne : qui met à jour quoi, et quand.",
    ],
    faq: [
      { question: "GLPI est-il une vraie CMDB ?", answer: "Il gère les actifs, leurs relations et l'analyse d'impact. Son dépôt parle de gestion des actifs et des configurations. Le terme CMDB n'est pas le titre d'un module de la documentation : nous détaillons avec vous ce qui est couvert." },
      { question: "Peut-on suivre du matériel non informatique ?", answer: "Les définitions d'actifs de GLPI 11 permettent de créer des types personnalisés. Nous vérifions avec vous ce qui a du sens à suivre." },
      { question: "L'inventaire automatique suffit-il ?", answer: "Il remonte la configuration technique. Les informations de gestion (affectation, emplacement, garantie) restent à renseigner ou à importer." },
    ],
    sources: [SRC.assets, SRC.impact, SRC.assetDefs, SRC.unmanaged, SRC.repo],
    related: ["inventaire", "licences-contrats-budgets", "migration-glpi11"],
  }),

  sol({
    path: "catalogue-formulaires",
    title: "Catalogue de services et formulaires GLPI 11",
    seoTitle: "Catalogue de services et formulaires GLPI 11",
    metaDescription:
      "Catalogue de services et formulaires natifs de GLPI 11 : demandes guidées, catégories, accès par profil. Paramétrage et migration de Formcreator par Audyxa.",
    navLabel: "Catalogue et formulaires",
    answer:
      "GLPI 11 intègre un catalogue de services et un créateur de formulaires : les utilisateurs choisissent une demande dans des catégories et remplissent un formulaire, qui crée le ticket. Audyxa conçoit votre catalogue, paramètre les accès par profil et migre vos formulaires Formcreator quand il y en a.",
    hero: "gBureau",
    probleme: [
      "Quand chacun écrit sa demande comme il veut, les techniciens passent du temps à poser les mêmes questions. Un formulaire guidé pose les bonnes questions dès le départ.",
    ],
    apport: [
      "Le catalogue de services est décrit comme une refonte du libre-service, avec catégories hiérarchiques, illustrations et recherche tolérante aux fautes de frappe (GLPI 11.0).",
      "Il s'active par entité, dans l'onglet d'accueil de l'assistance, avec barre de recherche et déploiement des catégories.",
      "Les formulaires sont natifs : le plugin Formcreator n'est plus nécessaire. Deux formulaires sont fournis par défaut, modifiables ou supprimables.",
      "Types de questions : réponse courte ou longue, date et heure, acteurs, urgence, type de demande, document, bouton radio, case à cocher, liste déroulante, élément GLPI.",
      "Un formulaire peut être épinglé en tête, et l'accès se filtre selon les droits de l'utilisateur ; les articles de la base de connaissances peuvent apparaître dans la même recherche.",
    ],
    table: {
      headers: ["Cas", "Ce qu'il faut savoir"],
      rows: [
        ["Nouvelle instance GLPI 11", "Formulaires et catalogue disponibles sans plugin"],
        ["Base GLPI 10 avec Formcreator", "Commande de migration documentée (migration:formcreator_plugin_to_core)"],
        ["Formulaires hors Formcreator", "L'import de formulaires de GLPI 10 vers 11 n'est pas possible autrement, selon la documentation"],
      ],
    },
    livrables: [
      "Arbre de catégories du catalogue validé avec vos équipes.",
      "Formulaires de vos demandes les plus fréquentes, avec leurs droits d'accès.",
      "Migration de vos formulaires Formcreator, avec contrôle après migration.",
      "Mode d'emploi pour que vos équipes créent leurs propres formulaires.",
    ],
    faq: [
      { question: "Le catalogue de services existe-t-il en GLPI 10 ?", answer: "La documentation le présente comme une nouveauté de GLPI 11. Avec GLPI 10, les formulaires passaient par le plugin Formcreator." },
      { question: "Les libellés sont-ils en français ?", answer: "GLPI propose une interface multilingue ; nous vérifions les libellés sur votre instance au paramétrage plutôt que de les citer d'avance." },
      { question: "Peut-on limiter un formulaire à certains agents ?", answer: "Oui, le contrôle d'accès filtre les formulaires selon les droits de l'utilisateur, par profil et par entité." },
    ],
    sources: [SRC.catalog, SRC.forms, SRC.migPlugins, SRC.helpdesk],
    related: ["helpdesk", "esm", "migration-glpi11"],
  }),

  sol({
    path: "licences-contrats-budgets",
    title: "Licences, contrats et budgets avec GLPI",
    seoTitle: "Licences, contrats et budgets avec GLPI | Audyxa",
    metaDescription:
      "Suivi des licences logicielles, contrats de maintenance, fournisseurs et budgets dans GLPI : échéances, alertes, coûts rattachés. Paramétrage par Audyxa.",
    navLabel: "Licences, contrats, budgets",
    answer:
      "GLPI relie licences, contrats, fournisseurs et budgets au matériel et aux logiciels du parc : échéances, nombre d'installations, préavis et coûts imputés. Audyxa saisit ou importe vos données de départ, paramètre les alertes d'échéance et vous forme à les tenir à jour.",
    hero: "gBureau",
    probleme: [
      "Un contrat de maintenance reconduit sans que personne l'ait décidé, une licence dépassée lors d'un contrôle, un budget dont on ignore le reste : ces surprises viennent de données éparpillées.",
    ],
    apport: [
      "Les licences sont liées aux logiciels inventoriés, avec nombre maximal d'utilisations ; elles ne se mettent pas à jour seules, une saisie humaine est nécessaire.",
      "Les contrats distinguent reconduction tacite ou expresse et portent un champ de préavis pour déclencher des alertes.",
      "Un contrat peut porter des coûts imputés à un budget GLPI, additionnés dans un onglet dédié.",
      "Un budget est défini par un montant et une période ; les éléments rattachés modifient le montant disponible.",
      "Les fournisseurs sont distingués des fabricants, avec leurs contacts.",
      "Les alertes se configurent par entité (contrats, licences expirées, certificats, domaines, tickets non résolus), à condition de configurer les notifications et les actions automatiques.",
    ],
    table: {
      headers: ["Objet", "Ce qu'il suit", "À savoir"],
      rows: [
        ["Licence", "Installations et quota", "Mise à jour humaine nécessaire"],
        ["Contrat", "Reconduction, préavis, coûts", "Alertes liées au préavis"],
        ["Budget", "Montant et période", "Le reste peut devenir négatif"],
        ["Fournisseur", "Contacts, tickets attribués", "Distinct du fabricant"],
      ],
    },
    livrables: [
      "Import de vos contrats, licences et fournisseurs existants.",
      "Alertes d'échéance paramétrées et testées.",
      "Rattachement des coûts aux budgets de votre choix.",
      "Procédure de mise à jour à confier à un responsable désigné.",
    ],
    faq: [
      { question: "GLPI compte-t-il les licences tout seul ?", answer: "Il inventorie les logiciels remontés par l'agent, mais la documentation précise que la gestion des licences n'est pas automatisée : une mise à jour humaine est nécessaire." },
      { question: "Les alertes d'échéance partent-elles par e-mail ?", answer: "Elles reposent sur les notifications et les actions automatiques de GLPI, qui doivent être configurées. Nous le faisons et le testons." },
      { question: "Peut-on gérer plusieurs budgets ?", answer: "Oui, un budget est défini par montant et période, et les éléments rattachés modifient le montant disponible." },
    ],
    sources: [SRC.licenses, SRC.contracts, SRC.budgets, SRC.alarms],
    related: ["parc-cmdb", "inventaire", "support"],
  }),

  sol({
    path: "esm",
    title: "GLPI pour les RH, services généraux et maintenance",
    seoTitle: "GLPI pour RH, services généraux, maintenance",
    metaDescription:
      "Étendre GLPI aux services non informatiques : demandes RH, services généraux, maintenance, avec entités, catégories et formulaires. Cadrage par Audyxa.",
    navLabel: "GLPI hors informatique (ESM)",
    answer:
      "GLPI est conçu pour le support informatique, et l'éditeur indique qu'il sert aussi d'autres équipes (services généraux, ressources humaines) grâce aux catégories et aux entités. Audyxa vous aide à décider si c'est pertinent chez vous et configure une séparation claire entre services.",
    hero: "gPostes",
    probleme: [
      "Les demandes RH, de travaux ou de fournitures arrivent par les mêmes canaux informels que les pannes informatiques, sans suivi ni responsable.",
    ],
    apportIntro: [
      "Point de vigilance : la documentation de GLPI n'emploie pas le terme ESM et ne présente pas de module de maintenance du bâtiment. Ce qui est documenté, ce sont les catégories, les entités et les formulaires. Nous les utilisons pour structurer ces demandes, sans promettre un logiciel métier RH ou de maintenance.",
    ],
    apport: [
      "L'éditeur écrit que GLPI sert d'autres équipes de support (services généraux, RH) grâce à ses catégories et ses entités.",
      "Les entités isolent des ensembles organisés hiérarchiquement, avec un terme volontairement neutre ; elles peuvent isoler des divisions ou des clients.",
      "Les catégories peuvent avoir un responsable ou un groupe technique et un modèle associé.",
      "Formulaires et catalogue de services (GLPI 11) filtrent l'accès par profil et par entité.",
      "Les règles métier affectent automatiquement catégorie, groupe, SLA ou OLA selon des critères.",
    ],
    table: {
      headers: ["Besoin", "Brique GLPI", "Limite à connaître"],
      rows: [
        ["Séparer les services", "Entités et profils", "Conception à faire au cadrage"],
        ["Router les demandes", "Catégories et règles", "Règles à écrire pour chaque flux"],
        ["Guider la demande", "Formulaires et catalogue", "GLPI 11 pour les formulaires natifs"],
        ["Suivre la maintenance du bâtiment", "Tickets et catégories", "Pas de module dédié dans la documentation"],
      ],
    },
    livrables: [
      "Schéma d'entités et de profils validé avec chaque service.",
      "Catégories, groupes et règles de routage des demandes.",
      "Formulaires des demandes RH ou services généraux les plus fréquentes.",
      "Avis écrit sur ce que GLPI couvre bien et ce qui demande un autre outil.",
    ],
    faq: [
      { question: "GLPI remplace-t-il un logiciel RH ?", answer: "Non. Il structure des demandes (attestation, accès, fournitures) mais ne gère ni paie ni dossiers du personnel. Nous le disons au cadrage." },
      { question: "Les données RH restent-elles confidentielles ?", answer: "Les entités et les profils permettent de limiter qui voit quoi. Nous paramétrons ces droits et les testons avec vous avant ouverture." },
      { question: "Faut-il une instance séparée pour chaque service ?", answer: "Pas forcément : les entités servent justement à séparer des ensembles dans une même instance. Le bon choix dépend de vos contraintes de confidentialité." },
    ],
    sources: [SRC.helpdesk, SRC.entities, SRC.catalog, SRC.slaOla],
    related: ["catalogue-formulaires", "helpdesk", "formation"],
  }),

  sol({
    path: "installation-serveur-local",
    title: "Installer GLPI sur un serveur local",
    seoTitle: "Installer GLPI sur un serveur local | Audyxa",
    metaDescription:
      "Installation de GLPI sur serveur local : prérequis PHP et MariaDB, serveur web, sauvegardes, mises à jour. Installation et exploitation par Audyxa au Bénin.",
    navLabel: "Installation sur serveur local",
    answer:
      "GLPI s'installe sur un serveur web avec PHP et MariaDB ou MySQL : GLPI 11 demande PHP 8.2 et MariaDB 10.6 au minimum, GLPI 12 demande PHP 8.3 et MariaDB 10.11. Audyxa prépare le serveur, installe GLPI, règle les sauvegardes et documente les mises à jour.",
    hero: "gSalleServeur",
    probleme: [
      "Installer GLPI se fait en quelques commandes ; l'exploiter dans la durée est plus exigeant : sauvegardes testées, mises à jour de PHP, droits sur les dossiers, clé de chiffrement à conserver.",
    ],
    apport: [
      "GLPI 11.0 exige PHP 8.2 minimum et MariaDB 10.6 minimum ou MySQL 8.0 minimum ; GLPI 12 (branche principale) exige PHP 8.3 et MariaDB 10.11.",
      "Seuls MySQL et MariaDB sont pris en charge. Serveurs web documentés : Apache 2, Nginx avec php-fpm, lighttpd et IIS, la racine web pointant sur le dossier public de GLPI.",
      "L'installation passe par l'archive publiée dans les versions GitHub (pas les archives « Source code »), l'écriture sur les dossiers files et config, puis l'assistant d'installation.",
      "Avant une mise à jour, la documentation demande de sauvegarder la base, le dossier d'installation, config (dont glpicrypt.key), files et plugins.",
    ],
    table: {
      caption: "Prérequis selon la version (dépôt GitHub de GLPI, consulté le 17 décembre 2026)",
      headers: ["Version", "PHP", "Base de données"],
      rows: [
        ["GLPI 11.0", "8.2 minimum", "MariaDB 10.6 ou MySQL 8.0 minimum"],
        ["GLPI 12", "8.3 minimum", "MariaDB 10.11 ou MySQL 8.0 minimum"],
      ],
    },
    extra: [
      {
        heading: "Le serveur lui-même",
        paragraphs: [
          "Le choix du matériel, de l'onduleur, du stockage et des sauvegardes est traité dans notre section [serveur local d'entreprise](/serveur-local). GLPI peut tourner sur un serveur dédié ou sur une machine virtuelle ; nous le décidons selon votre nombre d'utilisateurs.",
        ],
      },
    ],
    livrables: [
      "Serveur préparé et GLPI installé dans la version convenue.",
      "Sauvegarde planifiée de la base et des dossiers, avec test de restauration.",
      "Fiche d'exploitation : accès, clé de chiffrement, procédure de mise à jour.",
      "Sauvegarde de la clé glpicrypt.key remise à votre responsable.",
    ],
    faq: [
      { question: "Combien de temps pour installer GLPI ?", answer: "L'installation technique d'une instance se compte en heures une fois le serveur prêt. Le projet complet dépend de la reprise des données et de la formation ; nous donnons une estimation après cadrage." },
      { question: "Quel serveur faut-il pour GLPI ?", answer: "La documentation donne des versions minimales de PHP et de base de données, pas de configuration matérielle. Nous dimensionnons selon votre nombre d'utilisateurs et d'équipements." },
      { question: "Peut-on installer GLPI sur Windows ?", answer: "Le guide d'installation cite IIS parmi les serveurs web documentés. Nous recommandons de choisir en fonction des compétences de votre équipe." },
      { question: "Que sauvegarder avant une mise à jour ?", answer: "La base, le dossier d'installation, et les dossiers config (dont glpicrypt.key), files et plugins, selon le guide de mise à jour." },
    ],
    sources: [SRC.prereq, SRC.install, SRC.update, SRC.readme11, SRC.readme12],
    related: ["glpi-network-cloud", "migration-glpi11", "support"],
  }),

  sol({
    path: "glpi-network-cloud",
    title: "GLPI Network Cloud : offres et tarifs",
    seoTitle: "GLPI Network Cloud : offres et tarifs | Audyxa",
    metaDescription:
      "GLPI Network Cloud public ou privé, ou abonnement auto-hébergé : offres de l'éditeur, tarifs publics datés, support. Comparaison et accompagnement par Audyxa.",
    navLabel: "GLPI Network Cloud",
    answer:
      "GLPI Network est l'ensemble d'abonnements de Teclib', l'éditeur de GLPI : cloud public, cloud privé ou abonnement pour une instance auto-hébergée. Les tarifs publics relevés le 17 décembre 2026 vont de 19 € HT par mois et par utilisateur à 4 500 € HT par mois. Audyxa vous aide à choisir.",
    hero: "gReseau",
    probleme: [
      "Entre héberger GLPI soi-même, prendre un cloud de l'éditeur ou confier l'hébergement à un prestataire, le choix dépend de votre budget, de la sensibilité des données et de la compétence interne.",
    ],
    apportIntro: [
      "Les prix ci-dessous sont les tarifs publics de Teclib', pas des prix d'Audyxa. Ils proviennent de la grille en anglais de glpi-project.org, relevée le 17 décembre 2026 ; la page présente des incohérences (tarif par utilisateur ou par agent informatique) et peut changer : vérifiez-la avant toute décision.",
    ],
    apport: [
      "Public Cloud : 19 € HT par mois et par utilisateur, essai gratuit de 45 jours sans carte bancaire, ressources partagées, sauvegarde quotidienne.",
      "Private Cloud : 21 € HT par mois et par utilisateur, minimum de 25 utilisateurs facturés ; ajoute notamment un tunnel VPN IPSec, une instance de préproduction et des ressources dédiées.",
      "Abonnements auto-hébergés (par mois HT) : Basic 100 €, Standard 300 €, Advanced 1 000 €, Enterprise 4 500 €, avec support de niveau 3 et niveaux de plugins croissants.",
      "L'éditeur met à jour les instances cloud ; le support helpdesk de niveaux 2 et 3 est indiqué comme assuré par un partenaire.",
      "La clé d'abonnement s'enregistre dans la configuration de GLPI, où l'on peut aussi activer la place de marché de plugins.",
    ],
    table: {
      caption: "Offres de l'éditeur (euros hors taxes, grille consultée le 17 décembre 2026)",
      headers: ["Offre", "Tarif public", "Remarque"],
      rows: [
        ["Public Cloud", "19 € par mois et par utilisateur", "Essai de 45 jours, mises à jour automatiques"],
        ["Private Cloud", "21 € par mois et par utilisateur", "25 utilisateurs minimum, mises à jour sur demande"],
        ["Auto-hébergé Basic", "100 € par mois", "Support de niveau 3"],
        ["Auto-hébergé Standard", "300 € par mois", "Plus de plugins"],
        ["Auto-hébergé Advanced", "1 000 € par mois", "Seuils d'agents à vérifier sur la grille"],
        ["Auto-hébergé Enterprise", "4 500 € par mois", "Accès prioritaire, support étendu"],
      ],
    },
    livrables: [
      "Comparaison chiffrée de votre cas entre serveur local, cloud de l'éditeur et hébergement par Audyxa.",
      "Mise en service de l'option retenue et reprise de vos données.",
      "Aide à l'enregistrement de la clé d'abonnement si vous en prenez un.",
    ],
    faq: [
      { question: "Où sont hébergées les données du cloud de l'éditeur ?", answer: "Nous n'avons pas pu le confirmer dans les pages consultées. Demandez-le à l'éditeur avant de choisir ce cloud pour des données sensibles." },
      { question: "Un abonnement est-il obligatoire pour utiliser GLPI ?", answer: "Non. Le logiciel est libre (GPL-3.0). L'abonnement ajoute le support de l'éditeur, des plugins et des offres cloud." },
      { question: "Les prix indiqués sont-ils ceux d'Audyxa ?", answer: "Non, ce sont les tarifs publics de Teclib' en euros hors taxes. Nos propres tarifs d'intégration et d'hébergement sont établis sur devis." },
    ],
    sources: [SRC.pricing, SRC.network, SRC.helpFaq, SRC.aboutUs],
    related: ["installation-serveur-local", "support", "migration-glpi11"],
  }),

  sol({
    path: "migration-glpi11",
    title: "Migration vers GLPI 11",
    seoTitle: "Migration vers GLPI 11 depuis GLPI 9 ou 10",
    metaDescription:
      "Migrer GLPI 9.5 ou 10 vers GLPI 11 : sauvegardes, préproduction, plugins, Formcreator et Generic Objects. Point sur GLPI 12. Accompagnement Audyxa au Bénin.",
    navLabel: "Migration vers GLPI 11",
    answer:
      "On peut migrer directement une instance GLPI 9.5 ou 10.0 vers GLPI 11, d'après la FAQ de l'éditeur, en sauvegardant et en testant sur une préproduction. Audyxa vérifie vos plugins, migre Formcreator et Generic Objects, et vous signale que GLPI 12 est aussi disponible depuis octobre 2026.",
    hero: "gSalleServeur",
    probleme: [
      "Rester sur une ancienne version expose à des failles non corrigées et à des plugins qui cessent de suivre. Migrer sans préparation expose à une instance cassée un lundi matin.",
    ],
    apportIntro: [
      "GLPI 12.0.3 est la dernière version stable au 17 décembre 2026 ; la branche 11.0 reste maintenue (11.0.14). L'éditeur indique que son support couvre les deux dernières versions majeures : avec la 12, GLPI 10 sort de cette fenêtre, sans date de fin précisée pour la 11. Nous vous aidons à choisir entre 11 et 12 avant de migrer.",
    ],
    apport: [
      "La FAQ de l'éditeur indique un passage direct depuis 9.5.x ou 10.0.x ; le guide d'installation affirme que GLPI 11 contient les migrations depuis la version 0.85. Les deux sources divergent : nous testons toujours sur une copie.",
      "Étapes documentées : sauvegarder base et fichiers, déplacer l'ancienne installation, extraire la nouvelle archive, restaurer les dossiers sauvegardés, lancer la mise à jour.",
      "On peut aussi installer GLPI 11 sur un autre serveur et y importer la base 10.0.x, ce qui est recommandé pour une préproduction.",
      "Formcreator et Generic Objects sont intégrés au noyau de GLPI 11, avec des commandes de migration dédiées ; le plugin Fields est à mettre à jour.",
      "Depuis GLPI 11, l'exécution des plugins est suspendue quand de nouveaux fichiers sont détectés.",
      "Supprimés en 11.0.0 : l'API XML-RPC, l'export Sylk et l'onglet Gérer de la base de connaissances.",
    ],
    table: {
      headers: ["Étape", "Pourquoi", "Source"],
      rows: [
        ["Sauvegarde complète", "Retour arrière possible", "Guide de mise à jour"],
        ["Préproduction", "Tester sans risque la base migrée", "FAQ de l'éditeur"],
        ["Inventaire des plugins", "Certains sont intégrés, d'autres à mettre à jour", "Procédure de migration des plugins"],
        ["Contrôle des intégrations", "L'API XML-RPC est supprimée", "Journal des modifications 11.0"],
      ],
    },
    livrables: [
      "Audit de votre instance : version, plugins, volume de données.",
      "Migration sur préproduction avec compte rendu des écarts.",
      "Bascule planifiée à une date que vous choisissez, avec retour arrière préparé.",
      "Note de recommandation GLPI 11 ou GLPI 12 adaptée à votre cas.",
    ],
    faq: [
      { question: "Peut-on passer de GLPI 9.5 directement à GLPI 11 ?", answer: "La FAQ de l'éditeur le permet depuis 9.5.x et 10.0.x. D'autres pages de documentation sont moins nettes ; nous testons sur une copie avant toute bascule." },
      { question: "Faut-il migrer vers GLPI 11 ou GLPI 12 ?", answer: "La 12.0.3 est la dernière stable et la 11.0 reste maintenue. Le choix dépend de vos plugins, de la version de PHP de votre serveur et de votre calendrier. Ne présumez pas que les nouveautés de la 12 existent en 11." },
      { question: "Mes formulaires Formcreator sont-ils conservés ?", answer: "Une commande de migration vers les formulaires natifs existe depuis une base GLPI 10. Hors cette voie, l'import n'est pas possible selon la documentation." },
      { question: "Combien de temps dure une migration ?", answer: "Elle dépend du volume de données et des plugins. Nous ne donnons pas de durée avant l'audit." },
    ],
    sources: [SRC.helpFaq, SRC.update, SRC.migPlugins, SRC.changelog11, SRC.glpi12, SRC.releases],
    related: ["installation-serveur-local", "catalogue-formulaires", "support"],
  }),

  sol({
    path: "formation",
    title: "Formation GLPI pour administrateurs et techniciens",
    seoTitle: "Formation GLPI : administrateurs et techniciens",
    metaDescription:
      "Formation GLPI au Bénin pour administrateurs, techniciens et utilisateurs : tickets, inventaire, droits, notifications. Repères sur les formations de l'éditeur.",
    navLabel: "Formation GLPI",
    answer:
      "Audyxa forme vos équipes à GLPI sur votre propre instance : techniciens (tickets, inventaire), administrateurs (droits, règles, notifications) et utilisateurs (demandes). Aucune certification n'est délivrée par nous. L'éditeur propose de son côté quatre formations, de 1 400 à 2 500 € HT selon sa grille.",
    hero: "gFormation",
    probleme: [
      "Un GLPI bien installé mais mal pris en main reste vide ou mal utilisé : tickets mal classés, droits trop larges, inventaire jamais contrôlé.",
    ],
    apport: [
      "Prise en main des techniciens : créer, qualifier, assigner et clore un ticket, utiliser la base de connaissances.",
      "Formation des administrateurs : profils et entités, règles métier, notifications, actions automatiques, sauvegardes.",
      "Session des utilisateurs : déposer une demande, suivre son ticket, consulter la FAQ.",
      "Les exercices se font sur votre instance, avec vos catégories et vos formulaires.",
    ],
    table: {
      caption: "Formations proposées par l'éditeur Teclib' (grille consultée le 17 décembre 2026, dates de sessions non reprises)",
      headers: ["Formation", "Format", "Durée", "Tarif public HT"],
      rows: [
        ["Administration GLPI", "Présentiel, Paris", "5 jours", "2 500 €"],
        ["Administration GLPI", "En ligne", "3 jours puis 2 jours", "2 500 €"],
        ["Plugins", "En ligne", "2 jours", "1 400 €"],
        ["Support utilisateur", "En ligne", "2 jours", "1 400 €"],
      ],
    },
    livrables: [
      "Programme adapté à vos profils, validé avant la session.",
      "Supports de formation et exercices sur votre instance.",
      "Fiche de prise en main pour les utilisateurs.",
      "Liste de ressources de la communauté GLPI pour continuer seul.",
    ],
    faq: [
      { question: "La formation donne-t-elle une certification ?", answer: "Non. Notre formation ne débouche pas sur une certification, et la page des formations de l'éditeur n'annonce pas non plus de certification ni d'examen." },
      { question: "Où se déroule la formation ?", answer: "Dans vos locaux ou à distance, selon vos contraintes. Le format est à fixer au cadrage." },
      { question: "Quelle documentation existe en français ?", answer: "Le centre d'aide de l'éditeur regroupe documentation, FAQ, tutoriels et procédures, et la communauté dispose d'un forum. Nous indiquons les pages utiles à vos équipes." },
    ],
    sources: [SRC.trainings, SRC.community, SRC.helpCenter],
    related: ["helpdesk", "support", "esm"],
  }),

  sol({
    path: "support",
    title: "Support GLPI : maintenance et assistance",
    seoTitle: "Support et maintenance GLPI | Audyxa",
    metaDescription:
      "Support GLPI au Bénin : mises à jour, sauvegardes, dépannage, évolutions. Distinction entre support d'Audyxa et support de l'éditeur Teclib'. Devis sur demande.",
    navLabel: "Support GLPI",
    answer:
      "Le support GLPI d'Audyxa couvre l'exploitation de votre instance : mises à jour, sauvegardes, dépannage et évolutions de configuration. Il est distinct du support de l'éditeur Teclib', lié à ses abonnements. Les niveaux de service sont définis par écrit lors du devis, jamais avant.",
    hero: "technicien",
    probleme: [
      "Une instance GLPI évolue : nouvelles versions de PHP, correctifs de GLPI, plugins à suivre, utilisateurs qui arrivent. Sans responsable, elle vieillit en silence.",
    ],
    apport: [
      "Mises à jour de GLPI et de ses plugins, après sauvegarde et test sur une copie.",
      "Vérification des sauvegardes et des actions automatiques.",
      "Dépannage et réponse aux questions de vos techniciens.",
      "Évolutions de configuration : nouvelles catégories, formulaires, règles.",
    ],
    table: {
      headers: ["", "Support d'Audyxa", "Support de l'éditeur Teclib'"],
      rows: [
        ["Périmètre", "Votre instance et son exploitation", "Produit, selon l'abonnement GLPI Network"],
        ["Condition", "Convention écrite avec vous", "Abonnement auto-hébergé ou cloud"],
        ["Niveaux", "Définis dans le devis", "Support de niveau 3 sur les abonnements ; niveaux 2 et 3 indiqués comme assurés par un partenaire en cloud"],
      ],
    },
    livrables: [
      "Convention de support avec périmètre et modalités écrits.",
      "Calendrier des mises à jour convenu avec vous.",
      "Compte rendu après chaque intervention.",
    ],
    faq: [
      { question: "Quel temps de réponse garantissez-vous ?", answer: "Aucun délai n'est affiché ici. Les délais sont fixés dans la convention de support après échange sur votre besoin." },
      { question: "Le support de l'éditeur est-il inclus ?", answer: "Non. Il est lié aux abonnements GLPI Network de Teclib' ; la formule Community n'inclut pas de support correctif selon l'éditeur." },
      { question: "Dépannez-vous à distance ?", answer: "Les sujets d'exploitation de GLPI peuvent se traiter à distance par accès chiffré, selon ce qui est convenu. Les interventions matérielles demandent une présence sur place." },
    ],
    sources: [SRC.pricing, SRC.helpFaq, SRC.community],
    related: ["formation", "migration-glpi11", "glpi-network-cloud"],
  }),
];
