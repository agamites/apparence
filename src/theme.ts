// Le thème de chacun : une palette d'ambiance et un mode (clair, sombre, ou comme l'appareil).
// Le choix est gardé dans le compte (Plateforme) et recopié dans un cookie lisible par les deux briques, pour être posé
// sur la page avant même le premier affichage (voir SCRIPT_THEME).

export const PALETTES = [
  { id: 'parchemin', nom: 'Parchemin', ambiance: 'crème, encre brune, rubrique rouge' },
  { id: 'sylve', nom: 'Sylve', ambiance: 'verts mousse, écorce, or pâle' },
  { id: 'forge', nom: 'Forge et roche', ambiance: 'gris granit, cuivre, braise' },
  { id: 'comte', nom: 'Comté', ambiance: 'vert prairie, blé, brique' },
  { id: 'sang-cendre', nom: 'Sang et cendre', ambiance: 'noir charbon, rouge sombre, fer' },
  { id: 'arcanes', nom: 'Arcanes', ambiance: 'indigo nuit, violet, argent' },
  { id: 'sanctuaire', nom: 'Sanctuaire', ambiance: 'ivoire, or, bleu vitrail' },
  { id: 'ombre', nom: 'Ombre', ambiance: 'ardoise, brume, vert poison' },
] as const;
export type Palette = (typeof PALETTES)[number]['id'];

export const MODES = [
  { id: 'auto', nom: "Comme l'appareil" },
  { id: 'clair', nom: 'Clair' },
  { id: 'sombre', nom: 'Sombre' },
] as const;
export type Mode = (typeof MODES)[number]['id'];

export interface Theme {
  palette: Palette;
  mode: Mode;
}

export const THEME_PAR_DEFAUT: Theme = { palette: 'parchemin', mode: 'auto' };
export const COOKIE_THEME = 'agamites_theme';

export const estPalette = (x: unknown): x is Palette => PALETTES.some((p) => p.id === x);
export const estMode = (x: unknown): x is Mode => MODES.some((m) => m.id === x);

/** « sylve.sombre » → { palette: 'sylve', mode: 'sombre' } ; ce qui n'est pas reconnu prend la valeur par défaut. */
export function lireTheme(texte: string | null | undefined): Theme {
  const [palette, mode] = (texte ?? '').split('.');
  return {
    palette: estPalette(palette) ? palette : THEME_PAR_DEFAUT.palette,
    mode: estMode(mode) ? mode : THEME_PAR_DEFAUT.mode,
  };
}
export const ecrireTheme = (t: Theme) => `${t.palette}.${t.mode}`;

/** Le thème du cookie de cet appareil. */
export function themeDuCookie(): Theme {
  if (typeof document === 'undefined') return THEME_PAR_DEFAUT;
  const m = new RegExp(`(?:^|; )${COOKIE_THEME}=([^;]*)`).exec(document.cookie);
  return lireTheme(m ? decodeURIComponent(m[1]) : null);
}

/** Pose le thème sur la page et le retient dans le cookie de l'appareil (un an, tout le site). */
export function appliquerTheme(t: Theme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.palette = t.palette;
  document.documentElement.dataset.mode = t.mode;
  document.cookie = `${COOKIE_THEME}=${ecrireTheme(t)}; path=/; max-age=31536000; samesite=lax`;
  dispatchEvent(new CustomEvent(EVENEMENT_THEME, { detail: t }));
}

/** Prévient les écrans ouverts (la bascule de l'en-tête, « Mon compte ») qu'un thème vient d'être posé. */
export const EVENEMENT_THEME = 'agamites:theme';

/** Le mode qui s'affiche vraiment (« auto » résolu d'après l'appareil). */
export function modeAffiche(t: Theme): 'clair' | 'sombre' {
  if (t.mode !== 'auto') return t.mode;
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair';
}

/**
 * À mettre dans le <head> de chaque page (`<script>` en ligne, avant la feuille de style si possible) : pose le thème
 * du cookie avant le premier affichage, pour éviter un éclair clair sur un thème sombre.
 */
export const SCRIPT_THEME = `(function(){var m=/(?:^|; )${COOKIE_THEME}=([a-z-]+)\\.([a-z]+)/.exec(document.cookie);var h=document.documentElement;h.dataset.palette=m?m[1]:'parchemin';h.dataset.mode=m?m[2]:'auto';})();`;

/** Retient le thème dans le compte (Plateforme), pour le retrouver sur les deux briques et sur tous les appareils. */
export async function enregistrerTheme(t: Theme): Promise<void> {
  appliquerTheme(t);
  await fetch('/api/plateforme/v1/moi/theme', {
    method: 'PUT',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(t),
  }).catch(() => undefined);
}
