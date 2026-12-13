/**
 * RechercheChoix — chercher puis prendre, au fil de la frappe. Composant commun à toutes les briques d'Albert.
 *
 * Un champ ; dès la première lettre, un menu déroulant montre les résultats sous le champ, mis à jour à chaque
 * frappe (jamais de bouton « Chercher »). Accents et majuscules ignorés (côté serveur, ou avec `chercherDans`).
 * Clavier : ↓ ↑ pour se déplacer, Entrée pour prendre, Échap pour fermer, Début et Fin. Au doigt : on touche le résultat.
 * Modèle : la recherche de sorts de Gestion à Dédé (RechercheChoix + ChoixRecherche).
 *
 * Props :
 * - `chercher(q)` : renvoie les résultats de la requête (appel d'API ou `chercherDans(liste, …)`). Les réponses
 *   arrivées en retard sont ignorées : seule compte la dernière frappe.
 * - `rendu(t, q)` : ce qu'affiche une ligne du menu ; `q` sert à surligner (voir `Surligne`).
 * - `choisir(t)` : appelé quand on prend un résultat.
 * - `placeholder` : texte d'invite du champ.
 * Facultatives :
 * - `valeur` : texte affiché dans le champ quand on ne tape pas (le choix courant, ex. « Demi-elfe »). Sans elle, le
 *   champ se vide après chaque choix (ajout à une liste).
 * - `cle(t)` : clé React d'un résultat (par défaut sa position).
 * - `libelle` : nom du champ pour les lecteurs d'écran (par défaut le placeholder).
 * - `min` : nombre de lettres avant de chercher (1 par défaut ; 0 = le menu s'ouvre dès qu'on entre dans le champ).
 * - `exclure(t)` : résultats à ne pas proposer (déjà choisis…).
 * - `vide` : texte quand rien ne correspond.
 * - `id`, `desactive`, `invalide`, `autoFocus`.
 */
import { type ReactNode } from 'react';
export interface RechercheChoixProps<T> {
    chercher: (q: string) => Promise<T[]>;
    rendu: (t: T, q: string) => ReactNode;
    choisir: (t: T) => void;
    placeholder?: string;
    valeur?: string;
    cle?: (t: T) => string;
    libelle?: string;
    min?: number;
    exclure?: (t: T) => boolean;
    vide?: string;
    id?: string;
    desactive?: boolean;
    invalide?: boolean;
    autoFocus?: boolean;
}
export declare function RechercheChoix<T>({ chercher, rendu, choisir, placeholder, valeur, cle, libelle, min, exclure, vide, id, desactive, invalide, autoFocus, }: RechercheChoixProps<T>): import("react").JSX.Element;
/** Surligne dans `texte` la partie qui correspond à `requete` (accents ignorés). Pour les `rendu` de RechercheChoix. */
export declare function Surligne({ texte, requete }: {
    texte: string;
    requete: string;
}): import("react").JSX.Element;
/** Une ligne de résultat type : libellé surligné, détail en petit dessous (ex. nom anglais, source). */
export declare function LigneResultat({ texte, requete, detail }: {
    texte: string;
    requete: string;
    detail?: ReactNode;
}): import("react").JSX.Element;
