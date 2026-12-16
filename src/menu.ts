// Le menu commun d'Agamites, le même dans les deux briques.
// Chaque entrée dit à quelle brique elle appartient : un lien vers l'autre brique recharge la page,
// un lien dans sa propre brique peut naviguer sans rechargement (voir Cadre, propriété `naviguer`).
// Une entrée pas encore construite reste visible, grisée, avec l'infobulle « Bientôt » :
// quand un écran arrive, on passe `disponible` à true et on publie une nouvelle version du paquet.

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
export function pourProfils(e: EntreeMenu, profils: readonly string[] = []): boolean {
  if (!e.reservee_profil) return true;
  const voulus: readonly string[] = typeof e.reservee_profil === 'string' ? [e.reservee_profil] : e.reservee_profil;
  return voulus.some((x) => profils.includes(x));
}

export const MENU: readonly EntreeMenu[] = [
  { cle: 'accueil', texte: 'Accueil', chemin: '/', brique: 'plateforme', disponible: true },
  { cle: 'personnages', texte: 'Personnages', chemin: '/regles/personnages', brique: 'regles', disponible: true },
  // Ouverte depuis la 1.14.0 (Emmanuel, 16/12/2026 : Albert veut faire ses essais, ses premières pages sont prêtes).
  { cle: 'magie', texte: 'Magie', chemin: '/regles/magie', brique: 'regles', disponible: true },
  { cle: 'objets', texte: 'Objets', chemin: '/regles/objets', brique: 'regles', disponible: true },
  { cle: 'bestiaire', texte: 'Bestiaire', chemin: '/regles/bestiaire', brique: 'regles', disponible: true },
  { cle: 'mondes', texte: 'Mondes et PNJ', chemin: '/mondes', brique: 'plateforme', disponible: true },
  { cle: 'campagnes', texte: 'Campagnes', chemin: '/campagnes', brique: 'plateforme', disponible: true },
  {
    cle: 'joueurs',
    texte: 'Joueurs',
    chemin: '/joueurs',
    brique: 'plateforme',
    disponible: true,
    reservee_inviteurs: true,
  },
  {
    cle: 'atelier',
    texte: 'Atelier',
    chemin: '/regles/atelier',
    brique: 'regles',
    disponible: true,
    reservee_profil: ['admin', 'correcteur'],
  },
];

/** L'entrée qui correspond à un chemin de page (la plus longue qui en est le début). */
export function entreeActive(chemin: string, menu: readonly EntreeMenu[] = MENU): EntreeMenu | undefined {
  return [...menu]
    .filter((e) => (e.chemin === '/' ? chemin === '/' : chemin === e.chemin || chemin.startsWith(e.chemin + '/')))
    .sort((a, b) => b.chemin.length - a.chemin.length)[0];
}
