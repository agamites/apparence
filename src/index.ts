// @agamites/apparence : la charte « Grimoire » et les éléments d'écran communs aux deux briques d'Agamites.
// La feuille de style s'importe à part : import '@agamites/apparence/charte.css';
export { Cadre, Pied, PORTRAIT, texteVersions, type CadreProps, type VersionBrique, type Versions } from './Cadre.tsx';
export { Carte, Champ, Message, Vide } from './elements.tsx';
export { MENU, entreeActive, pourProfils, type Brique, type EntreeMenu, type Profil } from './menu.ts';
export { API_PLATEFORME, allerALaConnexion, appelAvecSession, deconnecter, moi, type Moi } from './session.ts';
export {
  COOKIE_THEME,
  EVENEMENT_THEME,
  MODES,
  PALETTES,
  SCRIPT_THEME,
  THEME_PAR_DEFAUT,
  appliquerTheme,
  ecrireTheme,
  enregistrerTheme,
  estMode,
  estPalette,
  lireTheme,
  modeAffiche,
  themeDuCookie,
  type Mode,
  type Palette,
  type Theme,
} from './theme.ts';
// 1.11.0 : les composants communs, repris des écrans de la brique Règles (et du « ? » commun aux deux briques).
export { Fenetre, type FenetreProps } from './composants/Fenetre.tsx';
export { Confirmer, type ConfirmerProps } from './composants/Confirmer.tsx';
export { Onglets, type Onglet, type OngletsProps } from './composants/Onglets.tsx';
export { ChampFiltre, type ChampFiltreProps } from './composants/ChampFiltre.tsx';
export { RechercheChoix, Surligne, LigneResultat, type RechercheChoixProps } from './composants/RechercheChoix.tsx';
export { Pagination, numerosPages, decouperPage, type PaginationProps } from './composants/Pagination.tsx';
export { FilAriane, type EtapeAriane } from './composants/FilAriane.tsx';
export { EntetePage, BoutonAide } from './composants/EntetePage.tsx';
export { Repliable } from './composants/Repliable.tsx';
export { normaliser, correspond, filtrerOptions, chercherDans, decouper } from './composants/recherche.ts';
export { Presents, usePresents, teinteDe, type Present, type PresentsProps } from './composants/Presents.tsx';
