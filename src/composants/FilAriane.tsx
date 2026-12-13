/**
 * FilAriane — « Accueil › Personnages › Importer un classeur », en tête de chaque écran.
 * « Accueil » est toujours ajouté en premier. La dernière étape est la page affichée (pas de lien).
 * Au téléphone, le fil passe à la ligne. Repris de la brique Règles (1.11.0).
 *
 * Props :
 * - `etapes` : `{ libelle, vers? }[]`, de la plus haute à la page affichée ; `vers` = chemin (ex. `/regles/personnages`).
 * - `naviguer` (facultatif) : comme pour le `Cadre`, change de page sans recharger ; sans lui, le lien recharge.
 */
import type { MouseEvent } from 'react';

export interface EtapeAriane {
  libelle: string;
  vers?: string;
}

export function FilAriane({
  etapes,
  naviguer,
}: {
  etapes: readonly EtapeAriane[];
  naviguer?: (chemin: string) => void;
}) {
  const toutes: EtapeAriane[] = [{ libelle: 'Accueil', vers: '/' }, ...etapes];
  const suivre = (vers: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!naviguer || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    naviguer(vers);
  };
  return (
    <nav className="ariane" aria-label="Fil d'Ariane">
      <ol>
        {toutes.map((e, i) => {
          const derniere = i === toutes.length - 1;
          return (
            <li key={i}>
              {derniere || !e.vers ? (
                <span aria-current={derniere ? 'page' : undefined}>{e.libelle}</span>
              ) : (
                <a href={e.vers} onClick={suivre(e.vers)}>
                  {e.libelle}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
