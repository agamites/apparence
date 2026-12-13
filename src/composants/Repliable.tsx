/**
 * Repliable — une partie qu'on replie ou déplie (élément `<details>` du navigateur). Un seul marqueur pour tout le
 * site : ▸ rouge qui pivote quand on ouvre. Nouveau en 1.11.0.
 *
 * Props :
 * - `titre` : ce qu'on lit sur la ligne qu'on clique.
 * - `children` : le contenu.
 * Facultatives :
 * - `bloc` : un encadré sur vélin (les grandes parties d'une page), au lieu d'une simple ligne.
 * - `resume` : quelques mots visibles seulement quand c'est replié (ce qu'on trouvera dedans).
 * - `ouvert` : ouvert au départ.
 */
import type { ReactNode } from 'react';

export function Repliable(p: {
  titre: ReactNode;
  children: ReactNode;
  bloc?: boolean;
  resume?: ReactNode;
  ouvert?: boolean;
}) {
  return (
    <details className={`repliable${p.bloc ? ' repliable-bloc' : ''}`} open={p.ouvert}>
      <summary>
        <span className="repliable-titre">{p.titre}</span>
        {p.resume && <span className="repliable-resume">{p.resume}</span>}
      </summary>
      <div className="repliable-corps">{p.children}</div>
    </details>
  );
}
