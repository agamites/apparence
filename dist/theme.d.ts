export declare const PALETTES: readonly [{
    readonly id: "parchemin";
    readonly nom: "Parchemin";
    readonly ambiance: "crème, encre brune, rubrique rouge";
}, {
    readonly id: "sylve";
    readonly nom: "Sylve";
    readonly ambiance: "verts mousse, écorce, or pâle";
}, {
    readonly id: "forge";
    readonly nom: "Forge et roche";
    readonly ambiance: "gris granit, cuivre, braise";
}, {
    readonly id: "comte";
    readonly nom: "Comté";
    readonly ambiance: "vert prairie, blé, brique";
}, {
    readonly id: "sang-cendre";
    readonly nom: "Sang et cendre";
    readonly ambiance: "noir charbon, rouge sombre, fer";
}, {
    readonly id: "arcanes";
    readonly nom: "Arcanes";
    readonly ambiance: "indigo nuit, violet, argent";
}, {
    readonly id: "sanctuaire";
    readonly nom: "Sanctuaire";
    readonly ambiance: "ivoire, or, bleu vitrail";
}, {
    readonly id: "ombre";
    readonly nom: "Ombre";
    readonly ambiance: "ardoise, brume, vert poison";
}];
export type Palette = (typeof PALETTES)[number]['id'];
export declare const MODES: readonly [{
    readonly id: "auto";
    readonly nom: "Comme l'appareil";
}, {
    readonly id: "clair";
    readonly nom: "Clair";
}, {
    readonly id: "sombre";
    readonly nom: "Sombre";
}];
export type Mode = (typeof MODES)[number]['id'];
export interface Theme {
    palette: Palette;
    mode: Mode;
}
export declare const THEME_PAR_DEFAUT: Theme;
export declare const COOKIE_THEME = "agamites_theme";
export declare const estPalette: (x: unknown) => x is Palette;
export declare const estMode: (x: unknown) => x is Mode;
/** « sylve.sombre » → { palette: 'sylve', mode: 'sombre' } ; ce qui n'est pas reconnu prend la valeur par défaut. */
export declare function lireTheme(texte: string | null | undefined): Theme;
export declare const ecrireTheme: (t: Theme) => string;
/** Le thème du cookie de cet appareil. */
export declare function themeDuCookie(): Theme;
/** Pose le thème sur la page et le retient dans le cookie de l'appareil (un an, tout le site). */
export declare function appliquerTheme(t: Theme): void;
/** Prévient les écrans ouverts (la bascule de l'en-tête, « Mon compte ») qu'un thème vient d'être posé. */
export declare const EVENEMENT_THEME = "agamites:theme";
/** Le mode qui s'affiche vraiment (« auto » résolu d'après l'appareil). */
export declare function modeAffiche(t: Theme): 'clair' | 'sombre';
/**
 * À mettre dans le <head> de chaque page (`<script>` en ligne, avant la feuille de style si possible) : pose le thème
 * du cookie avant le premier affichage, pour éviter un éclair clair sur un thème sombre.
 */
export declare const SCRIPT_THEME = "(function(){var m=/(?:^|; )agamites_theme=([a-z-]+)\\.([a-z]+)/.exec(document.cookie);var h=document.documentElement;h.dataset.palette=m?m[1]:'parchemin';h.dataset.mode=m?m[2]:'auto';})();";
/** Retient le thème dans le compte (Plateforme), pour le retrouver sur les deux briques et sur tous les appareils. */
export declare function enregistrerTheme(t: Theme): Promise<void>;
