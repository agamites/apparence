import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { type Brique, type EntreeMenu, MENU, entreeActive, pourProfils } from './menu.ts';
import { API_PLATEFORME, deconnecter } from './session.ts';
import { Presents } from './composants/Presents.tsx';
import { EVENEMENT_THEME, enregistrerTheme, modeAffiche, themeDuCookie, type Theme } from './theme.ts';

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
export function texteVersions(v: Versions | null): { court: string; long: string } | null {
  const lignes: [string, VersionBrique][] = [];
  if (v?.plateforme) lignes.push(['Plateforme', v.plateforme]);
  if (v?.regles) lignes.push(['Règles', v.regles]);
  if (!lignes.length) return null;
  return {
    court: lignes.map(([nom, x]) => `${nom} ${x.court}`).join(' · '),
    long: lignes.map(([nom, x]) => `${nom} : ${x.long}`).join('\n'),
  };
}

// Lue une fois par page : elle ne change qu'à une mise en ligne, qui demande de toute façon de recharger.
let versionsLues: Promise<Versions | null> | null = null;
function lireVersions() {
  versionsLues ??= fetch(`${API_PLATEFORME}/versions`, { credentials: 'same-origin' })
    .then((r) => (r.ok ? (r.json() as Promise<Versions>) : null))
    .catch(() => null);
  return versionsLues;
}

/** Le portrait de Lovecraft : la Plateforme le sert à la racine du site, pour les deux briques. */
export const PORTRAIT = '/lovecraft.jpg';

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
export function Cadre(p: CadreProps) {
  const menu = p.menu ?? MENU;
  const chemin = p.chemin ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
  const active = entreeActive(chemin, menu);
  const [theme, setTheme] = useState(themeDuCookie);
  const [versionsLuesIci, setVersions] = useState<Versions | null>(null);
  const donnees = p.versions !== undefined ? p.versions : versionsLuesIci;
  useEffect(() => {
    if (p.versions !== undefined) return;
    let actif = true;
    void lireVersions().then((v) => actif && setVersions(v));
    return () => {
      actif = false;
    };
  }, [p.versions]);
  const versions = texteVersions(donnees);
  useEffect(() => {
    const suivre = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    addEventListener(EVENEMENT_THEME, suivre);
    return () => removeEventListener(EVENEMENT_THEME, suivre);
  }, []);
  // La hauteur du bandeau, publiée dans --hauteur-entete (sur :root) : les panneaux collés en haut de l'écran s'y
  // calent (top: var(--hauteur-entete)) au lieu de passer sous le bandeau. Elle suit le bandeau s'il passe sur deux
  // lignes (écran étroit, jetons de présence).
  const bandeau = useRef<HTMLElement>(null);
  useEffect(() => {
    const b = bandeau.current;
    if (!b || typeof ResizeObserver === 'undefined') return;
    const publier = () =>
      document.documentElement.style.setProperty(
        '--hauteur-entete',
        `${Math.ceil(b.getBoundingClientRect().height)}px`,
      );
    publier();
    const o = new ResizeObserver(publier);
    o.observe(b);
    return () => {
      o.disconnect();
      document.documentElement.style.removeProperty('--hauteur-entete');
    };
  }, []);
  const sombre = modeAffiche(theme) === 'sombre';
  const basculer = () => {
    const t = { ...theme, mode: sombre ? ('clair' as const) : ('sombre' as const) };
    setTheme(t);
    void enregistrerTheme(t);
  };

  const suivre = (cible: string, brique: Brique) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!p.naviguer || brique !== p.brique || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    p.naviguer(cible);
  };

  return (
    <>
      <header className="entete" ref={bandeau}>
        <a className="marque" href="/" onClick={suivre('/', 'plateforme')}>
          <img className="portrait" src={PORTRAIT} alt="" width={32} height={39} />
          <span className="marque-texte">
            <span>Agamites</span>
            {versions && (
              <small className="marque-version" title={versions.long}>
                {versions.court}
              </small>
            )}
          </span>
        </a>
        <nav className="menu" aria-label="Menu principal">
          {menu
            .filter((e) => !e.reservee_inviteurs || p.peutInviter)
            .filter((e) => pourProfils(e, p.profils))
            .map((e) =>
              e.disponible ? (
                <a
                  key={e.cle}
                  href={e.chemin}
                  aria-current={active?.cle === e.cle ? 'page' : undefined}
                  onClick={suivre(e.chemin, e.brique)}
                >
                  {e.texte}
                </a>
              ) : (
                <span key={e.cle} className="bientot" title="Bientôt">
                  {e.texte}
                </span>
              ),
            )}
        </nav>
        <div className="compte">
          {p.presence !== false && <Presents {...(p.id ? { moi: p.id } : {})} nom={p.nom} />}
          <button
            type="button"
            className="bascule-mode"
            onClick={basculer}
            title={sombre ? 'Passer en clair' : 'Passer en sombre'}
            aria-label={sombre ? 'Passer en clair' : 'Passer en sombre'}
          >
            {sombre ? '☀' : '☾'}
          </button>
          <a
            className="compte-lien"
            href="/compte"
            title="Mon compte"
            aria-current={chemin === '/compte' ? 'page' : undefined}
            onClick={suivre('/compte', 'plateforme')}
          >
            <span className="initiale" aria-hidden="true">
              {p.nom.slice(0, 1).toUpperCase()}
            </span>
            <span>{p.nom}</span>
          </a>
          <button
            type="button"
            className="lien-bouton"
            onClick={
              p.surDeconnexion ??
              (() => {
                void deconnecter();
              })
            }
          >
            Se déconnecter
          </button>
        </div>
      </header>
      <main className="page">{p.children}</main>
      <Pied />
    </>
  );
}

export function Pied() {
  return (
    <footer className="pied">
      <span>
        <img className="portrait" src={PORTRAIT} alt="" width={26} height={32} />
        Agamites · dédié à H. P. Lovecraft
      </span>
      <span>Accès sur invitation</span>
    </footer>
  );
}
