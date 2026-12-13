/**
 * Confirmer — remplace la boîte `confirm()` du navigateur : une petite `Fenetre` qui dit ce qui va se passer,
 * avec « Annuler » et le bouton qui agit (rouge quand c'est une suppression). Nouveau en 1.11.0.
 *
 * Props :
 * - `ouverte`, `titre`, `children` (le texte : ce qui sera perdu, si c'est réversible).
 * - `confirmer()` : l'action ; `annuler()` : refermer sans rien faire (Échap, croix, fond, « Annuler »).
 * Facultatives : `libelle` (« Supprimer » par défaut), `danger` (vrai par défaut : bouton rouge).
 */
import type { ReactNode } from 'react';
import { Fenetre } from './Fenetre.tsx';

export interface ConfirmerProps {
  ouverte: boolean;
  titre: ReactNode;
  children: ReactNode;
  confirmer: () => void;
  annuler: () => void;
  libelle?: string;
  danger?: boolean;
}

export function Confirmer({
  ouverte,
  titre,
  children,
  confirmer,
  annuler,
  libelle = 'Supprimer',
  danger = true,
}: ConfirmerProps) {
  return (
    <Fenetre
      titre={titre}
      ouverte={ouverte}
      fermer={annuler}
      actions={
        <>
          <button type="button" className="bouton bouton-secondaire" onClick={annuler}>
            Annuler
          </button>
          <button type="button" className={`bouton${danger ? ' bouton-danger' : ''}`} onClick={confirmer}>
            {libelle}
          </button>
        </>
      }
    >
      {children}
    </Fenetre>
  );
}
