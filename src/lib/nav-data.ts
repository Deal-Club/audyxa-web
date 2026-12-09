import type { NavItem } from "@/types/content";
import { METHOD_CHAPTERS } from "@/lib/methode-content";

export const NAVIGATION: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Services", href: "/services" },
  {
    label: "Méthode",
    href: "/methode",
    children: METHOD_CHAPTERS.filter((c) => c.sections?.length).map((c) => ({
      label: `${c.number}. ${c.title}`,
      href: `/methode/${c.slug}`,
    })),
  },
  {
    label: "Serveur local",
    href: "/serveur-local",
    children: [
      { label: "Installation au Bénin", href: "/serveur-local" },
      { label: "Cabinets comptables", href: "/serveur-local/cabinet-comptable" },
      { label: "Études notariales", href: "/serveur-local/notaire" },
      { label: "Écoles", href: "/serveur-local/ecole" },
      { label: "Distribution", href: "/serveur-local/distribution" },
      { label: "Afrique francophone", href: "/serveur-local/afrique-francophone" },
      { label: "Articles", href: "/serveur-local/articles" },
    ],
  },
  { label: "Histoires", href: "/histoires" },
  { label: "Contact", href: "/contact" },
];
