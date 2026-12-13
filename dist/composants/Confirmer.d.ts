/**
 * Confirmer — remplace la boîte `confirm()` du navigateur : une petite `Fenetre` qui dit ce qui va se passer,
 * avec « Annuler » et le bouton qui agit (rouge quand c'est une suppression). Nouveau en 1.11.0.
 *
 * Props :
 * - `ouverte`, `titre`, `children` (le texte : ce qui sera perdu, si c'est réversible).
 * - `confirmer()` : l'action ; `annuler()` : refermer sans rien faire (Échap, croix, fond, « Annuler »).
 * Facultatives : `libelle` (« Supprimer » par défaut), `danger` (vrai par défaut : bouton rouge).
 */
import type { ReactNode } from 'react';
export interface ConfirmerProps {
    ouverte: boolean;
    titre: ReactNode;
    children: ReactNode;
    confirmer: () => void;
    annuler: () => void;
    libelle?: string;
    danger?: boolean;
}
export declare function Confirmer({ ouverte, titre, children, confirmer, annuler, libelle, danger, }: ConfirmerProps): import("react").JSX.Element;
