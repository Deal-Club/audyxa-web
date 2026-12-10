import type { SLPage } from "./types";
import { SL_CORE_PAGES } from "./pages";
import { SL_VILLES } from "./villes";
import { SL_PAYS } from "./pays";
import { SL_ARTICLES } from "./articles";

export const SL_BASE = "/serveur-local";

/** Toutes les pages de la section, page principale en premier. */
export const SL_PAGES: SLPage[] = [...SL_CORE_PAGES, ...SL_VILLES, ...SL_PAYS, ...SL_ARTICLES];

export function slHref(path: string): string {
  return path ? `${SL_BASE}/${path}` : SL_BASE;
}

export function getSLPage(path: string): SLPage | undefined {
  return SL_PAGES.find((p) => p.path === path);
}

export function slPagesOfKind(kind: SLPage["kind"]): SLPage[] {
  return SL_PAGES.filter((p) => p.kind === kind);
}

/** Fil d'Ariane : Accueil > Serveur local > (Bénin | Pays | Articles) > page. */
export function slBreadcrumbs(page: SLPage): { label: string; href?: string }[] {
  const crumbs: { label: string; href?: string }[] = [{ label: "Accueil", href: "/" }];
  if (page.path === "") {
    crumbs.push({ label: "Serveur local" });
    return crumbs;
  }
  crumbs.push({ label: "Serveur local", href: SL_BASE });
  if (page.kind === "pays") crumbs.push({ label: "Afrique francophone", href: slHref("afrique-francophone") });
  if (page.kind === "article") crumbs.push({ label: "Articles", href: slHref("articles") });
  crumbs.push({ label: page.navLabel });
  return crumbs;
}
