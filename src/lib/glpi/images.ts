import type { SLImage } from "@/lib/serveur-local/types";

/**
 * Images de l'offre GLPI : photos libres issues de Wikimedia Commons
 * (licences relevées via l'API Commons, voir public/images/CREDITS-GLPI.md).
 * Photos d'illustration : aucune ne montre une installation ou un client d'Audyxa.
 */

export type GlpiImageKey = "gPostes" | "gSalleServeur" | "gInventaire" | "gReseau" | "gFormation" | "gAdministration" | "gBanque" | "gSante" | "gEcole" | "gUniversite" | "gEntrepot" | "gCotonou" | "gBureau";

const GLPI_IMAGES: Record<GlpiImageKey, SLImage> = {
  gPostes: { src: "/images/glpi/poste-de-travail-salle-informatique.webp", alt: "Salle informatique avec rangées de postes de travail et d'écrans", width: 1600, height: 1060, credit: "Ekopodebrady", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Computer_Room_Mar_14_2021.jpg" },
  gSalleServeur: { src: "/images/glpi/salle-serveur-baies-allumees.webp", alt: "Salle serveur avec baies de serveurs alignées et voyants allumés", width: 1600, height: 933, credit: "The National Archives (UK)", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:A_view_of_the_server_room_at_The_National_Archives.jpg" },
  gInventaire: { src: "/images/glpi/inventaire-terminal-code-barres.webp", alt: "Main tenant un terminal portable de saisie devant un ordinateur tout-en-un portant une étiquette d'inventaire", width: 1600, height: 1008, credit: "Oleum", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%98%D0%BD%D0%B2%D0%B5%D0%BD%D1%82%D0%B0%D1%80%D0%B8%D0%B7%D0%B0%D1%86%D0%B8%D1%8F_%D1%82%D0%B5%D1%80%D0%BC%D0%B8%D0%BD%D0%B0%D0%BB%D0%BE%D0%BC_%D1%81%D0%B1%D0%BE%D1%80%D0%B0_%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85_Pidion_BIP-6000-C_%D0%B2_%D0%94%D0%92%D0%A4%D0%A3.jpg" },
  gReseau: { src: "/images/glpi/reseau-baie-switchs-cables.webp", alt: "Baie informatique avec switchs et câbles réseau branchés", width: 864, height: 1296, credit: "Yann", license: "CC BY-SA 3.0", licenseUrl: "http://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Computer_rack_with_switches_and_cables.jpg" },
  gFormation: { src: "/images/glpi/formation-salle-informatique-afrique.webp", alt: "Atelier de formation en salle informatique avec des participants devant des ordinateurs", width: 1600, height: 900, credit: "Slippery slope302", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:SWiP_workshop_at_Durban_University_of_Technology%2C_Indumiso_Campus.jpg" },
  gAdministration: { src: "/images/glpi/administration-publique-ministere-benin.webp", alt: "Bâtiment du ministère des affaires étrangères du Bénin vu de loin", width: 1440, height: 1080, credit: "Victoire Chris", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Minist%C3%A8re_des_affaires_%C3%A9trang%C3%A8res_du_B%C3%A9nin_vu_de_loin.jpg" },
  gBanque: { src: "/images/glpi/banque-immeuble-cotonou.webp", alt: "Immeuble d'une banque à Cotonou vu de profil", width: 1296, height: 972, credit: "Adoscam", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Vue_de_profil_d%27une_banque_a_cotonou-B%C3%A9nin.jpg" },
  gSante: { src: "/images/glpi/centre-de-sante-benin.webp", alt: "Centre de santé de Zogbodomey au Bénin", width: 1600, height: 1067, credit: "Adoscam", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Centre_de_sant%C3%A9_de_Zogbodomey_au_B%C3%A9nin_01.jpg" },
  gEcole: { src: "/images/glpi/ecole-salle-informatique-benin.webp", alt: "Salle informatique d'un collège d'enseignement général au Bénin", width: 1600, height: 1200, credit: "Fawaz.tairou", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:CEG_SEGBEYA_-_Salle_informatique_-_1.jpg" },
  gUniversite: { src: "/images/glpi/universite-parakou-entree.webp", alt: "Entrée de l'Université de Parakou", width: 1600, height: 1067, credit: "Africasounvi", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Universit%C3%A9_de_Parakou.jpg" },
  gEntrepot: { src: "/images/glpi/entrepot-aide-humanitaire.webp", alt: "Entrepôt sous tente avec sacs et caisses de marchandises empilés, où travaillent quelques personnes", width: 1600, height: 1067, credit: "Oxfam East Africa", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:An_aid_warehouse_%287554223204%29.jpg" },
  gCotonou: { src: "/images/glpi/cotonou-vue-panoramique-cadjehoun.webp", alt: "Vue panoramique du quartier de Cadjéhoun à Cotonou", width: 1166, height: 874, credit: "Adoscam", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Vue_panoramique_quartier_cadj%C3%A9houn-Cotonou_au_B%C3%A9nin_1.jpg" },
  gBureau: { src: "/images/glpi/bureau-carnet-et-stylo.webp", alt: "Stylo posé sur un carnet ouvert sur un bureau", width: 1600, height: 946, credit: "Thomas Martinsen faceline", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pen_on_a_notebook_%28Unsplash%29.jpg" },
};

export function isGlpiImageKey(key: string): key is GlpiImageKey {
  return key in GLPI_IMAGES;
}

export function glpiImg(key: GlpiImageKey, alt?: string): SLImage {
  const base = GLPI_IMAGES[key];
  return alt ? { ...base, alt } : base;
}
