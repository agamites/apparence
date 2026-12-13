/**
 * Fenetre — une fenêtre par-dessus la page (boîte de dialogue modale).
 * Échap, la croix ou un clic sur le fond la ferment ; le focus reste dedans tant qu'elle est ouverte, puis revient
 * où il était. Au téléphone, elle prend toute la largeur. Élément `<dialog>` du navigateur : rien à installer.
 *
 * Props :
 * - `titre` : titre de la fenêtre.
 * - `ouverte` : vrai pour l'afficher.
 * - `fermer()` : appelé quand on demande à fermer (le parent passe `ouverte` à faux).
 * - `children` : le contenu.
 * Facultatives :
 * - `actions` : boutons du pied (un seul bouton principal `.bouton`, les autres `.bouton-secondaire`).
 * - `large` : fenêtre plus large (tableaux).
 */
import { useEffect, useRef, type ReactNode } from 'react';

export interface FenetreProps {
  titre: ReactNode;
  ouverte: boolean;
  fermer: () => void;
  children: ReactNode;
  actions?: ReactNode;
  large?: boolean;
}

export function Fenetre({ titre, ouverte, fermer, children, actions, large }: FenetreProps) {
  const boite = useRef<HTMLDialogElement>(null);
  const fermerRef = useRef(fermer);
  useEffect(() => {
    fermerRef.current = fermer;
  });

  useEffect(() => {
    const d = boite.current;
    if (!d) return;
    if (ouverte && !d.open) d.showModal();
    else if (!ouverte && d.open) d.close();
  }, [ouverte]);

  return (
    <dialog
      ref={boite}
      className={`fenetre${large ? ' fenetre-large' : ''}`}
      // Échap : le navigateur annule ; on laisse le parent décider (il repasse `ouverte` à faux).
      onCancel={(e) => {
        e.preventDefault();
        fermerRef.current();
      }}
      // Clic sur le fond (hors de la boîte) : fermer.
      onMouseDown={(e) => {
        if (e.target === boite.current) fermerRef.current();
      }}
    >
      {ouverte && (
        <div className="fenetre-boite">
          <header className="fenetre-tete">
            <h2 className="fenetre-titre">{titre}</h2>
            <button type="button" className="fenetre-fermer" aria-label="Fermer" onClick={() => fermerRef.current()}>
              ×
            </button>
          </header>
          <div className="fenetre-corps">{children}</div>
          {actions && <footer className="fenetre-pied">{actions}</footer>}
        </div>
      )}
    </dialog>
  );
}
