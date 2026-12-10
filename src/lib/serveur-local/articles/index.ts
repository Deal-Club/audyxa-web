import type { SLPage } from "../types";
import { ARTICLE_LOCAL_OU_CLOUD } from "./serveur-local-ou-cloud";
import { ARTICLE_SERVEURS_PME } from "./meilleurs-serveurs-pme";
import { ARTICLE_LOGICIELS } from "./logiciels-gestion";
import { ARTICLE_SAUVEGARDE } from "./solutions-sauvegarde";
import { ARTICLE_CAHIER_DES_CHARGES } from "./cahier-des-charges";
import { ARTICLE_PROTECTION_DONNEES } from "./protection-donnees";

export const SL_ARTICLES: SLPage[] = [
  ARTICLE_LOCAL_OU_CLOUD,
  ARTICLE_SERVEURS_PME,
  ARTICLE_LOGICIELS,
  ARTICLE_SAUVEGARDE,
  ARTICLE_CAHIER_DES_CHARGES,
  ARTICLE_PROTECTION_DONNEES,
];
