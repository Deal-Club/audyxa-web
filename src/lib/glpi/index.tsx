import type { SLPage } from "@/lib/serveur-local/types";
import type { SLSection } from "@/components/serveur-local/sl-page";
import { GLPI_CORE } from "./pilier";
import { GLPI_SOLUTIONS } from "./solutions";
import { GLPI_SECTEURS } from "./secteurs";
import { GLPI_VILLES } from "./villes";
import { GLPI_PAYS } from "./pays";

export const GLPI_BASE = "/glpi";

/** Toutes les pages de l'offre, page pilier en premier. */
export const GLPI_PAGES: SLPage[] = [...GLPI_CORE, ...GLPI_SOLUTIONS, ...GLPI_SECTEURS, ...GLPI_VILLES, ...GLPI_PAYS];

export function glpiHref(path: string): string {
  return path ? `${GLPI_BASE}/${path}` : GLPI_BASE;
}

export function getGlpiPage(path: string): SLPage | undefined {
  return GLPI_PAGES.find((p) => p.path === path);
}

export function glpiPagesOfKind(kind: SLPage["kind"]): SLPage[] {
  return GLPI_PAGES.filter((p) => p.kind === kind);
}

/** Fil d'Ariane : Accueil > GLPI > page. */
export function glpiBreadcrumbs(page: SLPage): { label: string; href?: string }[] {
  const crumbs: { label: string; href?: string }[] = [{ label: "Accueil", href: "/" }];
  if (page.path === "") return [...crumbs, { label: "GLPI" }];
  return [...crumbs, { label: "GLPI", href: GLPI_BASE }, { label: page.navLabel }];
}

export const GLPI_SECTION: SLSection = {
  getPage: getGlpiPage,
  href: glpiHref,
  breadcrumbs: glpiBreadcrumbs,
  serviceType: "Intégration, hébergement, migration, formation et support GLPI",
  relatedTitle: "GLPI : solutions et pages liées",
  ctaTitle: (
    <>
      Un projet GLPI à cadrer,
      <br className="hidden min-[600px]:block" />
      migrer ou faire héberger ?
    </>
  ),
};
