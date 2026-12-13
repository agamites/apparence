/**
 * ChampFiltre — filtre une liste déjà affichée, au fil de la frappe (pas de bouton « Chercher »).
 * La comparaison sans accents ni majuscules se fait chez l'appelant avec `correspond` ou `filtrerOptions` (recherche.ts).
 * Échap ou la croix vident le filtre ; quand un filtre est actif, le nombre de résultats est annoncé.
 *
 * Props :
 * - `valeur` : le texte du filtre (contrôlé par le parent).
 * - `changer(v)` : appelé à chaque frappe.
 * - `nombre` : nombre d'éléments affichés après filtrage (annoncé seulement si un filtre est actif).
 * Facultatives : `placeholder` (« Filtrer… »), `libelle` (nom pour les lecteurs d'écran), `autoFocus`.
 */
export interface ChampFiltreProps {
    valeur: string;
    changer: (v: string) => void;
    nombre?: number;
    placeholder?: string;
    libelle?: string;
    autoFocus?: boolean;
}
export declare function ChampFiltre({ valeur, changer, nombre, placeholder, libelle, autoFocus, }: ChampFiltreProps): import("react").JSX.Element;
