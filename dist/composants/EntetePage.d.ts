/**
 * EntetePage — l'en-tête de chaque écran : titre, « ? » d'aide juste après, puis le bouton principal poussé à
 * droite. Repris de la brique Règles (classe `.entete-page`, 1.11.0).
 *
 * Props :
 * - `titre` : le titre de la page (un seul `h1` par page).
 * Facultatives :
 * - `aide()` : ouvre l'aide de l'écran (chaque brique garde son tiroir) ; sans elle, pas de « ? ».
 * - `actions` : le bouton principal (et au plus un ou deux autres), à droite.
 */
import type { ReactNode } from 'react';
export declare function BoutonAide({ ouvrir, libelle }: {
    ouvrir: () => void;
    libelle?: string;
}): import("react").JSX.Element;
export declare function EntetePage({ titre, aide, actions }: {
    titre: ReactNode;
    aide?: () => void;
    actions?: ReactNode;
}): import("react").JSX.Element;
