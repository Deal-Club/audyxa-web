/**
 * Configuration de l'offre GLPI.
 *
 * PARTENAIRE_SIGNE : la mention de partenariat n'est affichée que si la
 * variable d'environnement PARTENAIRE_SIGNE vaut "true" au moment du build.
 * Par défaut elle est fausse. La mention ne doit apparaître que sur les
 * pages du Bénin, jamais sur les pages d'autres pays.
 */
export const PARTENAIRE_SIGNE = process.env.PARTENAIRE_SIGNE === "true";

export const PARTENAIRE_MENTION = "Partenaire GLPI Network Registered au Bénin";

/** Date de dernière vérification du contenu GLPI (sources consultées). */
export const GLPI_UPDATED = "2026-12-17";
