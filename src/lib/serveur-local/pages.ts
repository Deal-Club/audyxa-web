import type { SLPage } from "./types";
import { img } from "./images";

/**
 * Page principale, pages sectorielles et page Afrique francophone.
 *
 * Aucune réalisation, aucun client, aucun prix ni délai d'Audyxa n'est
 * affiché : ces pages présentent le service (ce que nous proposons et
 * comment nous procédons). Les éléments à confirmer par Audyxa sont listés
 * dans SEO-CHANGELOG.md.
 */

const UPDATED = "2026-12-09";

const AFRIQUE_PAYS = ["Bénin", "Togo", "Sénégal", "Côte d'Ivoire", "Burkina Faso", "Niger", "Mali", "Cameroun", "Gabon"];

export const SL_CORE_PAGES: SLPage[] = [
  /* ------------------------------------------------------------------ */
  /* Page principale                                                     */
  /* ------------------------------------------------------------------ */
  {
    path: "",
    kind: "hub",
    title: "Installation de serveur local en entreprise au Bénin",
    seoTitle: "Installation de serveur local en entreprise au Bénin",
    metaDescription:
      "Audyxa installe et sécurise des serveurs locaux pour les organisations au Bénin : dimensionnement, logiciel de gestion, sauvegarde, onduleur et maintenance.",
    navLabel: "Installation au Bénin",
    kicker: "Serveur local au Bénin",
    answer:
      "Audyxa conçoit et installe des serveurs d'entreprise sur site au Bénin pour les organisations qui veulent garder leurs données et leurs logiciels de gestion dans leurs propres locaux. Nous partons de vos usages réels, dimensionnons le matériel, installons le système, le logiciel et la sauvegarde, puis formons vos équipes et assurons le suivi.",
    hero: img("salleServeur", "Baie de serveurs dans une salle informatique"),
    areaServed: ["Bénin"],
    blocks: [
      {
        heading: "Qu'est-ce qu'un serveur local en entreprise ?",
        paragraphs: [
          "Un serveur local, ou serveur sur site (on-premise), est un ordinateur dédié installé dans vos locaux qui héberge vos fichiers partagés, votre logiciel de gestion, votre base de données ou vos sauvegardes. Vos postes de travail s'y connectent par le réseau interne, sans dépendre d'un hébergeur extérieur pour fonctionner au quotidien.",
          "Ce choix convient aux organisations qui manipulent des données sensibles ou réglementées, qui travaillent avec une connexion internet irrégulière, ou qui veulent maîtriser l'emplacement physique de leurs informations. Il demande en contrepartie une installation propre, une alimentation électrique protégée, une sauvegarde testée et un suivi régulier.",
        ],
      },
      {
        heading: "Ce que nous installons",
        bullets: [
          "**Serveur de fichiers** : dossiers partagés par service, droits d'accès par personne, historique des versions.",
          "**Serveur d'application** : logiciel de gestion (ERP comme Odoo, comptabilité, gestion commerciale, gestion scolaire) hébergé dans vos locaux et accessible depuis vos postes.",
          "**Base de données** : stockage structuré pour vos applications métier, avec contrôle des accès.",
          "**Sauvegarde** : copies automatiques, dont au moins une hors du serveur principal, et tests de restauration.",
          "**Protection électrique et réseau** : onduleur, arrêt propre en cas de coupure, switch, routeur et câblage adaptés.",
          "**Accès à distance sécurisé** : quand vos équipes doivent travailler hors du bureau, un accès chiffré plutôt qu'une ouverture directe sur internet.",
        ],
        image: img("serveurTour", "Serveur tour installé dans un bureau"),
      },
      {
        heading: "Comment nous procédons",
        steps: [
          { title: "Cadrage des besoins", text: "Nous recensons vos utilisateurs, vos logiciels, vos volumes de données, vos contraintes réglementaires et l'état de vos locaux (électricité, réseau, emplacement possible du serveur)." },
          { title: "Dimensionnement et choix du matériel", text: "Nous proposons une configuration argumentée : processeur, mémoire, disques, redondance, onduleur, réseau. Vous recevez un devis détaillé avant tout achat." },
          { title: "Installation et configuration", text: "Mise en place du matériel, du système d'exploitation, des comptes, des droits d'accès, du logiciel de gestion et du réseau interne." },
          { title: "Sauvegarde et sécurité", text: "Paramétrage des sauvegardes automatiques, d'une copie externalisée, des mises à jour et d'un premier test de restauration documenté." },
          { title: "Formation et documentation", text: "Vos équipes apprennent les gestes utiles (accès, partage, restauration d'un fichier). Vous recevez un dossier technique : configuration, mots de passe d'administration remis de façon sécurisée, procédures." },
          { title: "Suivi et maintenance", text: "Surveillance, mises à jour, vérification des sauvegardes et intervention en cas de panne, selon le niveau de suivi convenu ensemble." },
        ],
      },
      {
        heading: "Serveur local ou cloud : comparaison rapide",
        paragraphs: [
          "Le serveur local n'est pas toujours la bonne réponse. Le tableau ci-dessous résume les différences qui pèsent le plus dans la décision. Pour une analyse complète, lisez notre article [serveur local ou cloud](/serveur-local/articles/serveur-local-ou-cloud-benin).",
        ],
        table: {
          caption: "Serveur local et cloud : points de comparaison",
          headers: ["Critère", "Serveur local", "Cloud"],
          rows: [
            ["Emplacement des données", "Dans vos locaux, sous votre contrôle physique", "Chez un hébergeur, souvent hors du pays"],
            ["Dépendance à internet", "Travail interne possible sans internet", "Indispensable pour accéder aux données"],
            ["Coût", "Investissement de départ, puis maintenance", "Abonnement récurrent, souvent par utilisateur"],
            ["Responsabilité technique", "À votre charge ou confiée à un prestataire", "Partagée avec l'hébergeur"],
            ["Sauvegarde", "À organiser, avec une copie hors site", "Souvent incluse, à vérifier dans le contrat"],
            ["Évolution", "Ajout de mémoire ou de disques, remplacement à terme", "Ajustable à la demande"],
          ],
        },
      },
      {
        heading: "Pour quelles organisations ?",
        paragraphs: [
          "Nous accompagnons les organisations dont l'activité repose sur des données qu'elles ne veulent pas confier à un tiers ou qu'elles doivent pouvoir consulter même sans internet. Chaque secteur a ses contraintes propres :",
        ],
        bullets: [
          "[Cabinets comptables](/serveur-local/cabinet-comptable) : dossiers clients, logiciels comptables, périodes de clôture.",
          "[Études notariales](/serveur-local/notaire) : actes, archives et confidentialité.",
          "[Écoles et établissements de formation](/serveur-local/ecole) : dossiers des élèves, notes, scolarité.",
          "[Distributeurs et grossistes](/serveur-local/distribution) : stocks, facturation, plusieurs points de vente.",
        ],
      },
      {
        heading: "Où intervenons-nous au Bénin ?",
        paragraphs: [
          "Notre fondateur est basé à Abomey-Calavi. Nous accompagnons les organisations de [Cotonou](/serveur-local/benin/cotonou), d'[Abomey-Calavi](/serveur-local/benin/abomey-calavi), de [Porto-Novo](/serveur-local/benin/porto-novo) et de [Parakou](/serveur-local/benin/parakou). Les modalités de déplacement sont précisées dans le devis selon le lieu et la nature des travaux.",
          "Pour une organisation située dans un autre pays d'Afrique francophone, consultez notre page [serveur local en Afrique francophone](/serveur-local/afrique-francophone), qui détaille ce qui peut se faire à distance et ce qui demande une présence sur place.",
        ],
        image: img("cablage", "Câbles réseau branchés sur un panneau de brassage"),
      },
      {
        heading: "Appels d'offres et plateformes de gestion on-premise",
        paragraphs: [
          "Les institutions et grandes organisations publient parfois des appels d'offres pour une plateforme de gestion hébergée dans leurs locaux. Nous pouvons vous aider à rédiger un cahier des charges clair (voir notre guide [rédiger le cahier des charges d'un serveur local](/serveur-local/articles/cahier-des-charges-serveur-local)) ou étudier un dossier de consultation pour y répondre.",
        ],
      },
      {
        heading: "Protection des données personnelles",
        paragraphs: [
          "Héberger des données sur votre propre serveur ne vous dispense pas des obligations légales. Au Bénin, le traitement des données personnelles relève du Code du numérique et de l'Autorité de Protection des Données à caractère Personnel (APDP). Nous en résumons l'essentiel, sources officielles à l'appui, dans l'article [protection des données et serveur local au Bénin](/serveur-local/articles/protection-donnees-serveur-local-benin).",
        ],
      },
    ],
    faq: [
      {
        question: "Combien coûte l'installation d'un serveur local en entreprise au Bénin ?",
        answer:
          "Le coût dépend du nombre d'utilisateurs, des logiciels à héberger, du volume de données et du niveau de redondance souhaité. Nous établissons un devis détaillé après le cadrage, en séparant le matériel, l'installation et le suivi.",
      },
      {
        question: "Faut-il une salle serveur dédiée ?",
        answer:
          "Pas forcément. Un serveur tour peut être installé dans un local fermé, ventilé et protégé de la poussière. Une baie et une climatisation dédiées deviennent utiles quand le nombre d'équipements augmente.",
      },
      {
        question: "Peut-on accéder au serveur depuis l'extérieur du bureau ?",
        answer:
          "Oui, par un accès à distance chiffré (VPN). Nous évitons d'exposer directement le serveur sur internet, car c'est une porte d'entrée fréquente pour les attaques.",
      },
      {
        question: "Que se passe-t-il en cas de coupure de courant ?",
        answer:
          "Un onduleur maintient le serveur alimenté quelques minutes et déclenche un arrêt propre si la coupure dure. Cela évite la corruption des données et les pannes de disques liées aux arrêts brutaux.",
      },
      {
        question: "Installez-vous des logiciels comme Odoo sur un serveur local ?",
        answer:
          "Oui, un ERP comme Odoo peut être installé sur votre serveur. Nous vérifions d'abord la licence adaptée (édition communautaire ou entreprise) et les besoins de vos services. Voir notre article sur les [logiciels de gestion à héberger sur un serveur local](/serveur-local/articles/logiciels-gestion-serveur-local).",
      },
      {
        question: "Proposez-vous la maintenance après l'installation ?",
        answer:
          "Oui. Le suivi comprend les mises à jour, la vérification des sauvegardes et l'intervention en cas d'incident. Son contenu exact est défini dans le devis.",
      },
    ],
    related: [
      "articles/serveur-local-ou-cloud-benin",
      "articles/meilleurs-serveurs-pme",
      "articles/solutions-sauvegarde-serveur-entreprise",
      "afrique-francophone",
      "benin/cotonou",
      "cabinet-comptable",
    ],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  /* Cabinets comptables                                                 */
  /* ------------------------------------------------------------------ */
  {
    path: "cabinet-comptable",
    kind: "secteur",
    title: "Serveur local pour cabinet comptable",
    seoTitle: "Serveur local pour cabinet comptable | Audyxa",
    metaDescription:
      "Serveur local pour cabinet comptable : logiciel comptable en réseau, dossiers clients protégés, sauvegarde testée et accès sécurisé pendant les clôtures.",
    navLabel: "Cabinets comptables",
    kicker: "Secteur : expertise comptable",
    answer:
      "Un serveur local permet à un cabinet comptable de faire tourner son logiciel comptable en réseau et de centraliser les dossiers de ses clients dans ses propres locaux. Audyxa installe ce serveur, organise les droits d'accès par collaborateur et met en place une sauvegarde capable de tenir les périodes de clôture.",
    hero: img("dossiers", "Classeurs et dossiers dans un bureau de cabinet"),
    areaServed: AFRIQUE_PAYS,
    blocks: [
      {
        heading: "Les besoins propres à un cabinet comptable",
        paragraphs: [
          "Un cabinet tient les pièces, les écritures et les déclarations de nombreuses entreprises clientes. Ces informations sont confidentielles, doivent être conservées plusieurs années et doivent rester disponibles au moment des échéances fiscales, quand toute l'équipe travaille en même temps sur les mêmes bases.",
          "Les logiciels comptables installés en version réseau ont besoin d'un poste central stable, avec des accès simultanés fiables. Un ordinateur de bureau partagé atteint vite ses limites : lenteurs, fichiers verrouillés, absence de sauvegarde automatique.",
        ],
      },
      {
        heading: "Ce que nous mettons en place",
        bullets: [
          "Un serveur dimensionné pour le nombre de collaborateurs qui travaillent en même temps sur le logiciel comptable.",
          "Une arborescence par client et par exercice, avec des droits d'accès par collaborateur et par mission.",
          "Une sauvegarde quotidienne automatique, une copie hors du cabinet et un test de restauration avant chaque période de clôture.",
          "Un onduleur pour éviter les arrêts brutaux pendant la saisie et les traitements de fin d'exercice.",
          "Un accès à distance chiffré pour les collaborateurs en mission chez les clients.",
        ],
      },
      {
        heading: "Points de vigilance",
        table: {
          headers: ["Sujet", "Risque", "Réponse"],
          rows: [
            ["Clôtures et échéances", "Serveur saturé ou en panne au pire moment", "Dimensionnement sur les pics de charge, surveillance des disques"],
            ["Confidentialité", "Accès d'un collaborateur à des dossiers qui ne le concernent pas", "Droits par client, journal des accès"],
            ["Conservation", "Perte d'archives d'exercices passés", "Sauvegardes versionnées et copie hors site"],
            ["Licences", "Logiciel installé hors des conditions de l'éditeur", "Vérification des licences réseau avant installation"],
          ],
        },
      },
      {
        heading: "Pour aller plus loin",
        paragraphs: [
          "Notre page [transformation digitale des cabinets comptables](/secteurs/cabinets-comptables) présente l'accompagnement global d'un cabinet. Pour choisir le logiciel à héberger, consultez notre article sur les [logiciels de gestion à installer sur un serveur local](/serveur-local/articles/logiciels-gestion-serveur-local).",
        ],
      },
    ],
    faq: [
      {
        question: "Un NAS suffit-il pour un petit cabinet comptable ?",
        answer:
          "Pour le partage de fichiers et la sauvegarde, un NAS professionnel peut suffire. Si le logiciel comptable exige un serveur Windows ou une base de données en réseau, un vrai serveur reste préférable.",
      },
      {
        question: "Peut-on garder le logiciel comptable actuel ?",
        answer:
          "Dans la plupart des cas, oui. Nous vérifions la version, la licence réseau et la procédure de migration de l'éditeur avant de déplacer les données sur le nouveau serveur.",
      },
      {
        question: "Comment protéger les dossiers clients en cas de vol ou d'incendie ?",
        answer:
          "Par une copie de sauvegarde conservée hors du cabinet, chiffrée, et testée régulièrement. Le serveur seul, même avec plusieurs disques, ne protège pas contre ces risques.",
      },
    ],
    related: ["", "articles/logiciels-gestion-serveur-local", "articles/solutions-sauvegarde-serveur-entreprise", "notaire"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  /* Notaires                                                            */
  /* ------------------------------------------------------------------ */
  {
    path: "notaire",
    kind: "secteur",
    title: "Serveur local pour étude notariale",
    seoTitle: "Serveur local pour étude notariale | Audyxa",
    metaDescription:
      "Serveur local pour étude notariale : actes et archives conservés sur site, accès par collaborateur, sauvegarde chiffrée hors de l'étude et traçabilité.",
    navLabel: "Études notariales",
    kicker: "Secteur : notariat",
    answer:
      "Une étude notariale peut héberger ses actes, ses archives numérisées et son logiciel de gestion sur un serveur installé dans ses locaux, pour garder la maîtrise de documents à forte valeur juridique. Audyxa conçoit ce serveur avec des accès limités par collaborateur, une traçabilité des consultations et une sauvegarde chiffrée conservée hors de l'étude.",
    hero: img("bureau", "Bureau professionnel avec poste de travail"),
    areaServed: AFRIQUE_PAYS,
    blocks: [
      {
        heading: "Pourquoi le notariat a des exigences particulières",
        paragraphs: [
          "Une étude conserve des actes, des pièces d'identité, des titres de propriété et des informations familiales et patrimoniales. Leur perte ou leur divulgation a des conséquences lourdes pour les clients et pour l'étude. La durée de conservation est longue et la capacité à retrouver un document ancien est un service attendu.",
          "Beaucoup d'études numérisent progressivement leurs archives papier. Ce chantier produit des volumes importants de fichiers qui doivent être classés, indexés et sauvegardés dès le départ.",
        ],
      },
      {
        heading: "L'architecture que nous proposons",
        bullets: [
          "Un serveur de fichiers avec une arborescence par dossier client et par type d'acte, et des droits limités aux personnes qui traitent le dossier.",
          "Une gestion électronique des documents (GED) hébergée sur le serveur pour rechercher un acte par nom, date ou référence.",
          "Un journal des accès pour savoir qui a consulté ou modifié un document.",
          "Une sauvegarde chiffrée avec une copie hors de l'étude et des restaurations testées.",
          "Un poste de numérisation relié au serveur pour alimenter directement les dossiers.",
        ],
        image: img("hdd", "Disque dur ouvert montrant les plateaux"),
      },
      {
        heading: "Numérisation des archives : par où commencer",
        steps: [
          { title: "Définir le plan de classement", text: "Avant de scanner, fixer la structure des dossiers et les règles de nommage, sinon la masse de fichiers devient inexploitable." },
          { title: "Prioriser", text: "Commencer par les dossiers les plus consultés et les plus récents, puis remonter dans le temps." },
          { title: "Contrôler la qualité", text: "Vérifier la lisibilité des scans et leur rattachement au bon dossier." },
          { title: "Sauvegarder dès le premier jour", text: "Les fichiers numérisés doivent être couverts par la sauvegarde immédiatement." },
        ],
      },
    ],
    faq: [
      {
        question: "Les archives numérisées remplacent-elles les originaux papier ?",
        answer:
          "Pas nécessairement : la valeur juridique d'une copie numérique dépend des règles applicables à votre profession et à votre pays. La numérisation sert d'abord à retrouver et consulter rapidement. Vérifiez les règles de conservation auprès de votre chambre professionnelle.",
      },
      {
        question: "Qui peut voir les dossiers sur le serveur ?",
        answer:
          "Uniquement les personnes autorisées pour chaque dossier. Les droits sont définis par collaborateur et les consultations sont journalisées.",
      },
      {
        question: "Une étude de petite taille a-t-elle besoin d'un serveur ?",
        answer:
          "Dès que plusieurs personnes partagent des dossiers et que les archives grossissent, un serveur ou un NAS professionnel avec sauvegarde devient plus sûr qu'un dossier partagé sur un ordinateur.",
      },
    ],
    related: ["", "articles/protection-donnees-serveur-local-benin", "articles/solutions-sauvegarde-serveur-entreprise", "cabinet-comptable"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  /* Écoles                                                              */
  /* ------------------------------------------------------------------ */
  {
    path: "ecole",
    kind: "secteur",
    title: "Serveur local pour école et établissement de formation",
    seoTitle: "Serveur local pour école et centre de formation",
    metaDescription:
      "Serveur local pour école : gestion scolaire, dossiers des élèves, notes et ressources pédagogiques hébergés sur site, utilisables même sans internet.",
    navLabel: "Écoles",
    kicker: "Secteur : éducation",
    answer:
      "Un serveur local permet à une école de faire tourner sa gestion scolaire (inscriptions, notes, paiements) et de partager ses ressources pédagogiques en réseau, même quand la connexion internet est faible. Audyxa installe ce serveur, sépare les accès de l'administration, des enseignants et des élèves, et met en place la sauvegarde des données scolaires.",
    hero: img("ecole", "Salle de classe équipée de tables et d'un tableau"),
    areaServed: AFRIQUE_PAYS,
    blocks: [
      {
        heading: "Ce qu'un serveur apporte à un établissement",
        bullets: [
          "Une **gestion scolaire centralisée** : inscriptions, classes, emplois du temps, notes, bulletins, scolarité et paiements.",
          "Des **ressources pédagogiques partagées** : cours, exercices et vidéos disponibles sur le réseau interne, sans consommer la bande passante internet.",
          "Une **salle informatique gérée** : comptes élèves, dossiers personnels, réinitialisation des postes.",
          "Des **données protégées** : dossiers des élèves et informations des familles accessibles aux seules personnes autorisées.",
        ],
      },
      {
        heading: "Séparer les usages",
        paragraphs: [
          "Dans une école, les usages administratifs et pédagogiques ne doivent pas se mélanger. Nous séparons les réseaux et les droits : l'administration et la comptabilité d'un côté, les enseignants de l'autre, les élèves et la salle informatique sur un espace distinct. Un élève ne doit jamais pouvoir atteindre les notes ou les paiements.",
        ],
        table: {
          headers: ["Profil", "Accès", "Restrictions"],
          rows: [
            ["Direction et secrétariat", "Gestion scolaire complète, dossiers, paiements", "Comptes nominatifs, journal des accès"],
            ["Enseignants", "Saisie des notes de leurs classes, ressources pédagogiques", "Pas d'accès aux paiements"],
            ["Élèves", "Ressources de cours, dossier personnel", "Réseau séparé, aucun accès administratif"],
          ],
        },
        image: img("switch", "Switch réseau avec câbles connectés"),
      },
      {
        heading: "Rentrée scolaire et pics de charge",
        paragraphs: [
          "Les inscriptions de rentrée, la saisie des notes et l'édition des bulletins concentrent l'activité sur quelques jours. Le serveur et le réseau doivent être dimensionnés pour ces pics, et une sauvegarde complète doit précéder chaque période sensible.",
          "Pour la dimension globale du numérique dans les établissements, voir notre page [écoles privées et universités](/secteurs/ecoles-privees-universites).",
        ],
      },
    ],
    faq: [
      {
        question: "Une école peut-elle fonctionner sans internet avec un serveur local ?",
        answer:
          "Oui pour tout ce qui est hébergé sur le serveur : gestion scolaire, fichiers, ressources de cours. Les services en ligne (messagerie, paiements mobiles) restent dépendants d'internet.",
      },
      {
        question: "Quel logiciel de gestion scolaire installer ?",
        answer:
          "Nous comparons les solutions installables sur site avec vos besoins réels (nombre d'élèves, cycles, frais de scolarité). Le choix se fait après le cadrage, pas avant.",
      },
      {
        question: "Comment protéger les données des élèves ?",
        answer:
          "Par des comptes nominatifs, des droits limités par profil, une sauvegarde chiffrée et le respect des règles nationales de protection des données personnelles.",
      },
    ],
    related: ["", "articles/logiciels-gestion-serveur-local", "articles/cahier-des-charges-serveur-local", "benin/abomey-calavi"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  /* Distribution                                                        */
  /* ------------------------------------------------------------------ */
  {
    path: "distribution",
    kind: "secteur",
    title: "Serveur local pour distributeur et grossiste",
    seoTitle: "Serveur local pour distributeur et grossiste | Audyxa",
    metaDescription:
      "Serveur local pour distributeur : gestion des stocks, facturation et points de vente reliés à un serveur central, avec sauvegarde et continuité de service.",
    navLabel: "Distribution",
    kicker: "Secteur : distribution",
    answer:
      "Un serveur local centralise les stocks, les achats, la facturation et les ventes d'un distributeur ou d'un grossiste, avec un logiciel de gestion qui continue de fonctionner dans l'entrepôt même quand internet est coupé. Audyxa installe ce serveur, le relie à vos points de vente et organise la synchronisation et la sauvegarde.",
    hero: img("serveurRack", "Serveur rack avec baies de disques en façade"),
    areaServed: AFRIQUE_PAYS,
    blocks: [
      {
        heading: "Les enjeux d'un distributeur",
        paragraphs: [
          "Un distributeur vit de la justesse de ses stocks et de la rapidité de sa facturation. Quand les quantités sont suivies sur plusieurs fichiers, les écarts d'inventaire, les ruptures et les ventes à crédit mal suivies coûtent cher. Un logiciel de gestion central, hébergé sur un serveur fiable, donne une seule version des stocks et des comptes clients.",
        ],
      },
      {
        heading: "Architecture type",
        bullets: [
          "Un serveur central au siège ou à l'entrepôt principal, avec le logiciel de gestion (stocks, achats, ventes, facturation).",
          "Des postes de caisse et de magasinage reliés au serveur par le réseau local.",
          "Pour les points de vente distants : un accès chiffré au serveur, ou un fonctionnement local avec synchronisation, selon la qualité de la connexion.",
          "Un onduleur et, si possible, une alimentation de secours pour maintenir la facturation pendant les coupures.",
          "Une sauvegarde automatique quotidienne et une copie hors site.",
        ],
        image: img("onduleur", "Onduleur pour protéger un serveur des coupures"),
      },
      {
        heading: "Plusieurs sites : quelle solution ?",
        table: {
          headers: ["Situation", "Approche conseillée", "Point d'attention"],
          rows: [
            ["Un seul entrepôt", "Serveur unique sur site", "Sauvegarde hors site indispensable"],
            ["Plusieurs magasins bien connectés", "Serveur central et accès chiffré", "Qualité et continuité de la connexion"],
            ["Magasins à connexion irrégulière", "Fonctionnement local et synchronisation", "Règles de synchronisation des stocks"],
          ],
        },
      },
      {
        heading: "Pour aller plus loin",
        paragraphs: [
          "Notre page [import-export et distribution](/secteurs/import-export-distribution) détaille l'accompagnement global du secteur. Pour le choix du logiciel, lisez [notre sélection de logiciels de gestion à héberger sur un serveur local](/serveur-local/articles/logiciels-gestion-serveur-local).",
        ],
      },
    ],
    faq: [
      {
        question: "Peut-on continuer à facturer pendant une coupure d'internet ?",
        answer:
          "Oui si le logiciel de gestion est hébergé sur le serveur local : les postes de l'entrepôt continuent d'y accéder par le réseau interne.",
      },
      {
        question: "Comment relier plusieurs points de vente au serveur ?",
        answer:
          "Par un accès chiffré (VPN) quand la connexion est stable, ou par une synchronisation périodique quand elle ne l'est pas. Le choix se fait site par site.",
      },
      {
        question: "Faut-il changer de logiciel de gestion ?",
        answer:
          "Pas toujours. Si l'outil actuel répond aux besoins, nous l'installons sur un serveur plus fiable. Sinon, nous comparons des solutions adaptées avant toute migration.",
      },
    ],
    related: ["", "articles/logiciels-gestion-serveur-local", "articles/meilleurs-serveurs-pme", "benin/parakou"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  /* Afrique francophone                                                 */
  /* ------------------------------------------------------------------ */
  {
    path: "afrique-francophone",
    kind: "afrique",
    title: "Serveur local en Afrique francophone : à distance et sur place",
    seoTitle: "Serveur local en Afrique francophone | Audyxa",
    metaDescription:
      "Serveur local en Afrique francophone : ce qu'Audyxa réalise à distance (cadrage, configuration, suivi) et ce qui exige une présence sur place (pose, câblage).",
    navLabel: "Afrique francophone",
    kicker: "Afrique francophone",
    answer:
      "Audyxa accompagne des projets de serveur local dans les pays d'Afrique francophone en combinant travail à distance et interventions sur place. Le cadrage, le dimensionnement, la configuration logicielle et le suivi se font à distance, tandis que la pose du matériel, le câblage et les tests physiques exigent une présence dans vos locaux.",
    hero: img("technicien", "Technicien branchant des câbles sur un serveur"),
    areaServed: AFRIQUE_PAYS,
    blocks: [
      {
        heading: "Ce qui se fait à distance",
        bullets: [
          "**Cadrage** : entretiens avec la direction et les utilisateurs, inventaire des logiciels et des volumes de données.",
          "**Dimensionnement** : choix de la configuration et rédaction du cahier des charges ou de la demande de prix aux fournisseurs.",
          "**Configuration logicielle** : système, comptes, droits, logiciel de gestion, sauvegarde, une fois le serveur raccordé et un accès à distance sécurisé ouvert.",
          "**Formation** : sessions en visioconférence pour les administrateurs et les utilisateurs.",
          "**Suivi** : surveillance, mises à jour et vérification des sauvegardes.",
        ],
      },
      {
        heading: "Ce qui exige une présence sur place",
        bullets: [
          "Réception et contrôle du matériel livré.",
          "Pose du serveur, de la baie, de l'onduleur et des équipements réseau.",
          "Câblage, brassage et tests de connectivité.",
          "Premier démarrage et ouverture de l'accès à distance sécurisé.",
          "Remplacement physique d'une pièce défectueuse (disque, alimentation).",
        ],
        image: img("baieRack", "Serveurs montés dans une baie rack"),
      },
      {
        heading: "Répartition type d'un projet",
        table: {
          caption: "Qui fait quoi, et où",
          headers: ["Étape", "À distance", "Sur place"],
          rows: [
            ["Cadrage des besoins", "Oui", "Visite utile pour les locaux et l'électricité"],
            ["Choix du matériel et devis", "Oui", "Non"],
            ["Livraison et pose", "Non", "Oui"],
            ["Câblage et réseau", "Non", "Oui"],
            ["Installation des logiciels", "Oui, après raccordement", "Possible"],
            ["Formation", "Oui", "Possible"],
            ["Maintenance logicielle", "Oui", "Non"],
            ["Panne matérielle", "Diagnostic", "Remplacement de la pièce"],
          ],
        },
      },
      {
        heading: "Pays couverts",
        paragraphs: [
          "Chaque pays a son propre cadre de protection des données et ses propres règles de marchés publics. Nos pages pays les résument, sources officielles à l'appui :",
        ],
        bullets: [
          "[Togo](/serveur-local/pays/togo)",
          "[Sénégal](/serveur-local/pays/senegal)",
          "[Côte d'Ivoire](/serveur-local/pays/cote-divoire)",
          "[Burkina Faso](/serveur-local/pays/burkina-faso)",
          "[Niger](/serveur-local/pays/niger)",
          "[Mali](/serveur-local/pays/mali)",
          "[Cameroun](/serveur-local/pays/cameroun)",
          "[Gabon](/serveur-local/pays/gabon)",
          "Pour le Bénin, voir la page [installation de serveur local au Bénin](/serveur-local).",
        ],
      },
      {
        heading: "Préparer un projet à distance",
        steps: [
          { title: "Désigner un référent sur place", text: "Une personne de votre organisation qui connaît les locaux et peut recevoir le matériel." },
          { title: "Décrire les locaux", text: "Emplacement prévu, ventilation, prises électriques, arrivée internet, photos du local." },
          { title: "Lister les logiciels et les utilisateurs", text: "Ce qui tourne aujourd'hui, qui l'utilise et ce qui doit changer." },
          { title: "Prévoir l'accès à distance", text: "Une connexion internet suffisante pendant la phase de configuration." },
        ],
      },
    ],
    faq: [
      {
        question: "Peut-on installer un serveur sans déplacement ?",
        answer:
          "La configuration logicielle peut se faire à distance si une personne sur place pose et raccorde le matériel en suivant nos instructions. La pose, le câblage et les tests physiques restent mieux réalisés par un technicien présent.",
      },
      {
        question: "Le matériel peut-il être acheté localement ?",
        answer:
          "Oui, et c'est souvent préférable pour la garantie et le service après-vente. Nous rédigeons la configuration attendue pour que vous puissiez consulter les fournisseurs de votre pays.",
      },
      {
        question: "Comment se passe la maintenance à distance ?",
        answer:
          "Par un accès chiffré au serveur, des alertes de surveillance et des vérifications planifiées des sauvegardes. Une intervention sur place n'est nécessaire qu'en cas de panne matérielle.",
      },
    ],
    related: ["", "pays/togo", "pays/senegal", "pays/cote-divoire", "articles/cahier-des-charges-serveur-local", "articles/serveur-local-ou-cloud-benin"],
    updated: UPDATED,
  },
];
