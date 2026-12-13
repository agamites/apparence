/**
 * ChampFiltre — filtre une liste déjà affichée, au fil de la frappe (pas de bouton « Chercher »).
 * La comparaison sans accents ni majuscules se fait chez l'appelant avec `correspond` ou `filtrerOptions` (recherche.ts).
 * Échap ou la croix vident le filtre ; quand un filtre est actif, le nombre de résultats est annoncé.
 *
 * Props :
 * - `valeur` : le texte du filtre (contrôlé par le parent).
 * - `changer(v)` : appelé à chaque frappe.
 * - `nombre` : nombre d'éléments affichés après filtrage (annoncé seulement si un filtre est actif).
 * Facultatives : `placeholder` (« Filtrer… »), `libelle` (nom pour les lecteurs d'écran), `autoFocus`.
 */

export interface ChampFiltreProps {
  valeur: string;
  changer: (v: string) => void;
  nombre?: number;
  placeholder?: string;
  libelle?: string;
  autoFocus?: boolean;
}

export function ChampFiltre({
  valeur,
  changer,
  nombre,
  placeholder = 'Filtrer…',
  libelle,
  autoFocus,
}: ChampFiltreProps) {
  return (
    <div className="cf">
      <span className="cf-saisie">
        <input
          type="search"
          value={valeur}
          onChange={(e) => changer(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && valeur) {
              e.preventDefault();
              e.stopPropagation();
              changer('');
            }
          }}
          placeholder={placeholder}
          aria-label={libelle ?? placeholder}
          autoComplete="off"
          spellCheck={false}
          autoFocus={autoFocus}
          className="cf-champ"
        />
        {valeur && (
          <button type="button" className="cf-vider" aria-label="Vider le filtre" onClick={() => changer('')}>
            ×
          </button>
        )}
      </span>
      {valeur && nombre !== undefined && (
        <span className="cf-compte" role="status">
          {nombre === 0 ? 'aucun résultat' : `${nombre} résultat${nombre > 1 ? 's' : ''}`}
        </span>
      )}
    </div>
  );
}
