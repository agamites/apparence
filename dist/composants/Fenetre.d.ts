/**
 * Fenetre — une fenêtre par-dessus la page (boîte de dialogue modale).
 * Échap, la croix ou un clic sur le fond la ferment ; le focus reste dedans tant qu'elle est ouverte, puis revient
 * où il était. Au téléphone, elle prend toute la largeur. Élément `<dialog>` du navigateur : rien à installer.
 *
 * Props :
 * - `titre` : titre de la fenêtre.
 * - `ouverte` : vrai pour l'afficher.
 * - `fermer()` : appelé quand on demande à fermer (le parent passe `ouverte` à faux).
 * - `children` : le contenu.
 * Facultatives :
 * - `actions` : boutons du pied (un seul bouton principal `.bouton`, les autres `.bouton-secondaire`).
 * - `large` : fenêtre plus large (tableaux).
 */
import { type ReactNode } from 'react';
export interface FenetreProps {
    titre: ReactNode;
    ouverte: boolean;
    fermer: () => void;
    children: ReactNode;
    actions?: ReactNode;
    large?: boolean;
}
export declare function Fenetre({ titre, ouverte, fermer, children, actions, large }: FenetreProps): import("react").JSX.Element;
