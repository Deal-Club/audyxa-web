import type { SLBlock, SLKind, SLPage, SLSource } from "@/lib/serveur-local/types";
import { img, type SLImageKey } from "@/lib/serveur-local/images";
import { glpiImg, isGlpiImageKey, type GlpiImageKey } from "./images";
import { GLPI_UPDATED } from "./config";

/** Date de consultation des sources de l'offre GLPI. */
export const CONSULTED = "2026-12-17";

const H = "https://help.glpi-project.org/documentation";

/** Sources de l'éditeur de GLPI, réutilisées d'une page à l'autre. */
export const SRC = {
  tickets: { label: "Documentation GLPI : cycle de vie des tickets", url: `${H}/modules/assistance/tickets/ticketlifecycle.md`, consultedOn: CONSULTED },
  slaOla: { label: "Documentation GLPI : niveaux de service (SLA et OLA)", url: `${H}/modules/configuration/service_levels.md`, consultedOn: CONSULTED },
  changes: { label: "Documentation GLPI : changements", url: `${H}/modules/assistance/changes.md`, consultedOn: CONSULTED },
  kb: { label: "Documentation GLPI : base de connaissances", url: `${H}/modules/tools/knowledgebase.md`, consultedOn: CONSULTED },
  notif: { label: "Documentation GLPI : notifications", url: `${H}/modules/configuration/notifications/definitions.md`, consultedOn: CONSULTED },
  agent: { label: "Documentation de GLPI Agent", url: "https://glpi-agent.readthedocs.io/en/latest/", consultedOn: CONSULTED },
  agentInstall: { label: "GLPI Agent : installation", url: "https://glpi-agent.readthedocs.io/en/latest/installation/index.html", consultedOn: CONSULTED },
  agentNd: { label: "GLPI Agent : découverte réseau", url: "https://glpi-agent.readthedocs.io/en/latest/tasks/network-discovery.html", consultedOn: CONSULTED },
  agentNi: { label: "GLPI Agent : inventaire réseau", url: "https://glpi-agent.readthedocs.io/en/latest/tasks/network-inventory.html", consultedOn: CONSULTED },
  agentReleases: { label: "GLPI Agent : versions publiées sur GitHub", url: "https://github.com/glpi-project/glpi-agent/releases", consultedOn: CONSULTED },
  assets: { label: "Documentation GLPI : actifs", url: `${H}/modules/assets.md`, consultedOn: CONSULTED },
  unmanaged: { label: "Documentation GLPI : équipements non gérés", url: `${H}/modules/assets/unmanaged_assets.md`, consultedOn: CONSULTED },
  impact: { label: "Documentation GLPI : analyse d'impact", url: `${H}/modules/configuration/general/impact_analysis.md`, consultedOn: CONSULTED },
  assetDefs: { label: "Documentation GLPI : définitions d'actifs", url: `${H}/modules/configuration/asset-definitions.md`, consultedOn: CONSULTED },
  catalog: { label: "Documentation GLPI : catalogue de services", url: `${H}/modules/assistance/service-catalog.md`, consultedOn: CONSULTED },
  forms: { label: "Documentation GLPI : formulaires", url: `${H}/modules/administration/forms.md`, consultedOn: CONSULTED },
  licenses: { label: "Documentation GLPI : licences", url: `${H}/modules/management/licenses.md`, consultedOn: CONSULTED },
  contracts: { label: "Documentation GLPI : contrats", url: `${H}/modules/management/contract.md`, consultedOn: CONSULTED },
  budgets: { label: "Documentation GLPI : budgets", url: `${H}/modules/management/budgets.md`, consultedOn: CONSULTED },
  alarms: { label: "Documentation GLPI : options d'alarme", url: `${H}/modules/configuration/notifications/alarm_options.md`, consultedOn: CONSULTED },
  entities: { label: "Documentation GLPI : entités", url: `${H}/modules/administration/entities.md`, consultedOn: CONSULTED },
  helpdesk: { label: "glpi-project.org : logiciel de helpdesk", url: "https://www.glpi-project.org/en/helpdesk-software/", consultedOn: CONSULTED },
  prereq: { label: "Guide d'installation de GLPI : prérequis", url: "https://glpi-install.readthedocs.io/en/latest/prerequisites.html", consultedOn: CONSULTED },
  install: { label: "Guide d'installation de GLPI : installation", url: "https://glpi-install.readthedocs.io/en/latest/install/index.html", consultedOn: CONSULTED },
  update: { label: "Guide d'installation de GLPI : mise à jour", url: "https://glpi-install.readthedocs.io/en/latest/update.html", consultedOn: CONSULTED },
  readme11: { label: "README de GLPI 11.0 sur GitHub", url: "https://raw.githubusercontent.com/glpi-project/glpi/11.0/bugfixes/README.md", consultedOn: CONSULTED },
  readme12: { label: "README de GLPI (branche principale, GLPI 12) sur GitHub", url: "https://raw.githubusercontent.com/glpi-project/glpi/main/README.md", consultedOn: CONSULTED },
  releases: { label: "GLPI : versions publiées sur GitHub", url: "https://github.com/glpi-project/glpi/releases", consultedOn: CONSULTED },
  changelog11: { label: "Journal des modifications de GLPI 11.0", url: "https://raw.githubusercontent.com/glpi-project/glpi/11.0/bugfixes/CHANGELOG.md", consultedOn: CONSULTED },
  migPlugins: { label: "Procédure : migration de plugins de GLPI 10 vers GLPI 11", url: "https://help.glpi-project.org/procedures/migrate-of-specific-plugins-from-glpi-10-to-glpi-11.md", consultedOn: CONSULTED },
  glpi12: { label: "glpi-project.org : GLPI 12", url: "https://www.glpi-project.org/en/glpi-12-release/", consultedOn: CONSULTED },
  helpFaq: { label: "Centre d'aide GLPI (FAQ, procédures)", url: "https://help.glpi-project.org/llms-full.txt", consultedOn: CONSULTED },
  pricing: { label: "glpi-project.org : tarifs GLPI Network", url: "https://www.glpi-project.org/en/pricing/", consultedOn: CONSULTED },
  network: { label: "Documentation GLPI : configuration GLPI Network", url: `${H}/modules/configuration/general/glpi_network.md`, consultedOn: CONSULTED },
  trainings: { label: "glpi-project.org : formations", url: "https://glpi-project.org/en/trainings/", consultedOn: CONSULTED },
  community: { label: "glpi-project.org : communauté", url: "https://www.glpi-project.org/en/community/", consultedOn: CONSULTED },
  helpCenter: { label: "Centre d'aide GLPI : plan du site", url: "https://help.glpi-project.org/sitemap.md", consultedOn: CONSULTED },
  aboutUs: { label: "glpi-project.org : à propos de Teclib'", url: "https://www.glpi-project.org/en/about-us/", consultedOn: CONSULTED },
  repo: { label: "Dépôt GitHub de GLPI (licence GPL-3.0)", url: "https://api.github.com/repos/glpi-project/glpi", consultedOn: CONSULTED },
} satisfies Record<string, SLSource>;

export interface GlpiPageInput {
  path: string;
  kind: SLKind;
  title: string;
  seoTitle: string;
  metaDescription: string;
  navLabel: string;
  answer: string;
  hero: SLImageKey | GlpiImageKey;
  /** Texte alternatif propre à la page ; sinon celui de l'image. */
  heroAlt?: string;
  blocks: SLBlock[];
  faq: { question: string; answer: string }[];
  sources?: SLSource[];
  related: string[];
  areaServed?: string[];
}

/** Assemble une page de l'offre GLPI avec la date de mise à jour commune. */
export function glpiPage(p: GlpiPageInput): SLPage {
  return {
    path: p.path,
    kind: p.kind,
    title: p.title,
    seoTitle: p.seoTitle,
    metaDescription: p.metaDescription,
    navLabel: p.navLabel,
    kicker: "",
    answer: p.answer,
    hero: isGlpiImageKey(p.hero) ? glpiImg(p.hero, p.heroAlt) : img(p.hero, p.heroAlt),
    blocks: p.blocks,
    faq: p.faq,
    sources: p.sources,
    related: p.related,
    areaServed: p.areaServed,
    updated: GLPI_UPDATED,
  };
}

/** Démarche type d'un projet GLPI : décrite, sans durée ni prix inventés. */
export const DEMARCHE_STEPS: { title: string; text: string }[] = [
  { title: "Cadrage", text: "Échange sur votre organisation, le nombre d'utilisateurs et de sites, les besoins prioritaires. À l'issue, un périmètre écrit que vous validez." },
  { title: "Mise en place", text: "Installation et paramétrage de GLPI selon le périmètre validé, sur votre serveur ou sur une plateforme hébergée." },
  { title: "Reprise des données", text: "Import des données utiles (utilisateurs, matériel, contrats), puis vérification avec vos équipes." },
  { title: "Formation et recette", text: "Prise en main par les équipes concernées, test des scénarios réels, corrections avant l'ouverture aux utilisateurs." },
  { title: "Suivi", text: "Accompagnement après la mise en service, selon le niveau de support convenu avec vous." },
];
