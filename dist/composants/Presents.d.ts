export interface Present {
    id: string;
    prenom: string;
    initiales: string;
}
/** Une teinte stable par joueur (la même dans les deux briques), tirée de son identifiant. */
export declare function teinteDe(id: string): number;
/** Les joueurs en ligne, tenus à jour : un signal toutes les 30 secondes, et au retour sur l'onglet. */
export declare function usePresents(actif?: boolean): Present[];
export interface PresentsProps {
    /** Le joueur de la page : son identifiant (ou, à défaut, son prénom), pour ne pas se montrer lui-même. */
    moi?: string;
    nom?: string;
    /** Une liste déjà lue (les tests, ou une page qui la tient elle-même) : le composant ne signale rien. */
    liste?: Present[];
}
/** Les jetons des autres joueurs en ligne ; rien s'il n'y a personne d'autre. */
export declare function Presents(p: PresentsProps): import("react").JSX.Element | null;
