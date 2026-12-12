export type Brique = 'plateforme' | 'regles';
export interface EntreeMenu {
    /** Identifiant stable, utilisé pour désigner l'entrée active. */
    cle: string;
    texte: string;
    chemin: string;
    brique: Brique;
    disponible: boolean;
    /** Entrée montrée seulement à ceux qui peuvent inviter (MJ et administrateurs). */
    reservee_inviteurs?: boolean;
    /** Entrée montrée seulement aux comptes qui ont ce profil, ou l'un de ces profils. */
    reservee_profil?: Profil | readonly Profil[];
}
/** Les profils d'un compte, en plus de « joueur » (contrat, section 5.4). `correcteur` depuis la 1.10.0 (v0.10). */
export type Profil = 'mj' | 'admin' | 'correcteur';
/** L'entrée est-elle pour ce compte, d'après ses profils ? */
export declare function pourProfils(e: EntreeMenu, profils?: readonly string[]): boolean;
export declare const MENU: readonly EntreeMenu[];
/** L'entrée qui correspond à un chemin de page (la plus longue qui en est le début). */
export declare function entreeActive(chemin: string, menu?: readonly EntreeMenu[]): EntreeMenu | undefined;
