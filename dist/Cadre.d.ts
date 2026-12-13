import { type ReactNode } from 'react';
import { type Brique, type EntreeMenu } from './menu.ts';
/** La version en ligne d'une brique, telle que la Plateforme la donne (`GET /api/plateforme/v1/versions`). */
export interface VersionBrique {
    /** Court, pour l'en-tête : « #110 », ou la date du dernier changement (« 3 déc. »). */
    court: string;
    /** Pour le survol : la version complète et l'heure de sa mise en ligne. */
    long: string;
}
export interface Versions {
    plateforme: VersionBrique | null;
    regles: VersionBrique | null;
}
/** Ce que l'en-tête écrit sous « Agamites », et son survol ; rien tant qu'aucune brique n'a de version notée. */
export declare function texteVersions(v: Versions | null): {
    court: string;
    long: string;
} | null;
/** Le portrait de Lovecraft : la Plateforme le sert à la racine du site, pour les deux briques. */
export declare const PORTRAIT = "/lovecraft.jpg";
export interface CadreProps {
    /** La brique qui affiche la page : ses liens peuvent naviguer sans rechargement. */
    brique: Brique;
    /** Prénom du joueur connecté (champ `nom` de /moi ou du JWT). */
    nom: string;
    /** Vrai pour les MJ et les administrateurs (champ `peut_inviter` de /moi) : montre l'entrée « Joueurs ». */
    peutInviter?: boolean;
    /** Les profils du joueur (champ `roles` de /moi ou du jeton) : certaines entrées leur sont réservées. */
    profils?: readonly string[];
    /** Chemin de la page affichée ; par défaut, celui de la barre d'adresse. Sert à souligner l'entrée active. */
    chemin?: string;
    /** Navigation sans rechargement dans sa propre brique (votre routeur). Sans elle, les liens rechargent la page. */
    naviguer?: (chemin: string) => void;
    /** Remplace la déconnexion par défaut (fermer la session puis retourner à l'accueil). */
    surDeconnexion?: () => void;
    /** Pour tester une entrée du menu avant de publier une version du paquet. */
    menu?: readonly EntreeMenu[];
    /** Les versions en ligne ; par défaut, le Cadre les demande lui-même à la Plateforme (depuis la 1.7.0). */
    versions?: Versions | null;
    /** L'identifiant du joueur connecté (champ `id` de /moi ou `sub` du jeton) : il ne se voit pas parmi les présents. */
    id?: string;
    /**
     * Qui est en ligne (1.12.0) : le Cadre signale la présence du joueur à la Plateforme et montre les autres en jetons
     * aux initiales. `false` l'éteint (une page de connexion, un test).
     */
    presence?: boolean;
    children: ReactNode;
}
/** L'en-tête avec le menu commun, le contenu de la page, puis le pied de page. */
export declare function Cadre(p: CadreProps): import("react").JSX.Element;
export declare function Pied(): import("react").JSX.Element;
