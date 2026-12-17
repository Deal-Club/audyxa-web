/**
 * Section « Serveur local » : types de contenu.
 *
 * Règle anti-invention : aucun client, chiffre, prix, délai ou réalisation
 * n'est écrit ici sans source vérifiée ou confirmation d'Audyxa. Les faits
 * externes portent leur source (URL ouverte + date de consultation).
 */

export interface SLImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Texte d'attribution à afficher quand la licence l'exige. */
  credit?: string;
  /** Nom court de la licence (ex. « CC BY-SA 4.0 »). */
  license?: string;
  licenseUrl?: string;
  /** Page d'origine de l'image. */
  sourceUrl?: string;
}

export interface SLTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

/** Fiche d'un produit dans un article « top » : faits relevés sur le site officiel. */
export interface SLProduct {
  name: string;
  vendor: string;
  category: string;
  /** Caractéristiques relevées sur la page officielle (libellé, valeur). */
  specs: [string, string][];
  /** À qui cela convient, déduit des caractéristiques. */
  bestFor: string;
  /** Prix affiché sur le site officiel, ou phrase « prix non publié ». */
  price: string;
  sourceUrl: string;
  consultedOn: string;
}

export interface SLBlock {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
  table?: SLTable;
  products?: SLProduct[];
  image?: SLImage;
}

export interface SLSource {
  label: string;
  url: string;
  consultedOn: string;
}

export type SLKind = "hub" | "solution" | "secteur" | "afrique" | "ville" | "pays" | "article";

export interface SLPage {
  /** Chemin sous /serveur-local, sans slash initial ("" pour la page principale). */
  path: string;
  kind: SLKind;
  /** H1 de la page. */
  title: string;
  /** Balise <title> (60 caractères max, marque comprise si possible). */
  seoTitle: string;
  metaDescription: string;
  /** Libellé court (menu, footer, cartes). */
  navLabel: string;
  kicker: string;
  /** Réponse directe en deux phrases, placée en tête de page (AEO). */
  answer: string;
  hero: SLImage;
  blocks: SLBlock[];
  faq: { question: string; answer: string }[];
  sources?: SLSource[];
  /** Chemins sous /serveur-local ("" = page principale) à proposer en fin de page. */
  related: string[];
  /** Zone desservie, pour le schema Service. */
  areaServed?: string[];
  /** Date de rédaction ou de révision (AAAA-MM-JJ). */
  updated: string;
}
