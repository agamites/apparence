/**
 * Pagination — se déplacer entre les pages d'une liste. À placer EN HAUT ET EN BAS de la liste (règle d'Albert).
 * Première, précédente, numéros (la première, la dernière et deux de part et d'autre de la courante), suivante,
 * dernière, et un champ « Page » pour sauter directement à une page (Entrée ou « Aller »).
 * Rien n'est affiché s'il n'y a qu'une page.
 *
 * Props :
 * - `page` : la page affichée (à partir de 1).
 * - `pages` : le nombre de pages.
 * - `aller(p)` : appelé avec la page demandée (déjà ramenée entre 1 et `pages`).
 * Facultative : `libelle` (« Pages » par défaut, pour distinguer le haut et le bas aux lecteurs d'écran).
 */
import { useState, type ReactNode } from 'react';

/** Numéros affichés : première, dernière et deux de part et d'autre de la page courante ; null = « … ». */
export function numerosPages(page: number, pages: number): (number | null)[] {
  const garder = new Set([1, pages, ...[-2, -1, 0, 1, 2].map((d) => page + d)].filter((p) => p >= 1 && p <= pages));
  const tries = [...garder].sort((a, b) => a - b);
  return tries.flatMap((p, i) => (i > 0 && p - tries[i - 1]! > 1 ? [null, p] : [p]));
}

/** Les éléments d'une page (`taille` par page) : petit utilitaire pour les listes paginées côté écran. */
export function decouperPage<T>(
  liste: readonly T[],
  page: number,
  taille: number,
): { elements: T[]; pages: number; page: number } {
  const pages = Math.max(1, Math.ceil(liste.length / taille));
  const p = Math.min(pages, Math.max(1, page));
  return { elements: liste.slice((p - 1) * taille, p * taille), pages, page: p };
}

export interface PaginationProps {
  page: number;
  pages: number;
  aller: (p: number) => void;
  libelle?: string;
}

export function Pagination({ page, pages, aller, libelle = 'Pages' }: PaginationProps) {
  const [saisie, setSaisie] = useState('');
  if (pages <= 1) return null;
  const vers = (p: number) => aller(Math.min(pages, Math.max(1, p)));
  const bouton = (p: number, texte: ReactNode, nom: string, inactif: boolean) => (
    <button type="button" className="pg-bouton" aria-label={nom} disabled={inactif} onClick={() => vers(p)}>
      {texte}
    </button>
  );
  return (
    <nav className="pg" aria-label={libelle}>
      <span className="pg-numeros">
        {bouton(1, '«', 'Première page', page <= 1)}
        {bouton(page - 1, '‹', 'Page précédente', page <= 1)}
        {numerosPages(page, pages).map((p, i) =>
          p === null ? (
            <span key={`e${i}`} className="pg-ellipse" aria-hidden="true">
              …
            </span>
          ) : p === page ? (
            <span key={p} className="pg-courante" aria-current="page">
              {p}
            </span>
          ) : (
            <span key={p}>{bouton(p, p, `Page ${p}`, false)}</span>
          ),
        )}
        {bouton(page + 1, '›', 'Page suivante', page >= pages)}
        {bouton(pages, '»', 'Dernière page', page >= pages)}
      </span>
      <form
        className="pg-aller"
        onSubmit={(e) => {
          e.preventDefault();
          const n = Number(saisie);
          if (saisie && Number.isFinite(n)) vers(Math.round(n));
          setSaisie('');
        }}
      >
        <label>
          Page{' '}
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={pages}
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            placeholder={`${page} / ${pages}`}
            className="pg-champ"
          />
        </label>
        <button type="submit" className="pg-bouton">
          Aller
        </button>
      </form>
    </nav>
  );
}
