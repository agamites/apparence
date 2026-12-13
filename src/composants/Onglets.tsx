/**
 * Onglets — une rangée d'onglets (modèle : les pages en panneau de Gestion à Dédé, la bibliothèque).
 * Les onglets principaux sont en petites capitales ; `secondaire` donne une rangée plus discrète, à mettre dessous
 * (ex. types d'objets sous les lieux). Le nombre d'éléments suit le nom. Au téléphone, la rangée passe à la ligne
 * (jamais de défilement horizontal). Clavier : ← → entre les onglets, Début et Fin.
 *
 * Props :
 * - `onglets` : `{ cle, libelle, nombre? }[]`.
 * - `actif` : la clé de l'onglet choisi.
 * - `choisir(cle)` : appelé au clic (ou au clavier).
 * - `secondaire` : rangée discrète.
 * Facultative : `libelle` (nom de la rangée pour les lecteurs d'écran).
 */
import { useRef, type KeyboardEvent } from 'react';

export interface Onglet {
  cle: string;
  libelle: string;
  nombre?: number;
}

export interface OngletsProps {
  onglets: readonly Onglet[];
  actif: string;
  choisir: (cle: string) => void;
  secondaire?: boolean;
  libelle?: string;
}

export function Onglets({ onglets, actif, choisir, secondaire = false, libelle }: OngletsProps) {
  const rangee = useRef<HTMLDivElement>(null);
  const clavier = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = onglets.findIndex((o) => o.cle === actif);
    let n = -1;
    if (e.key === 'ArrowRight') n = (i + 1) % onglets.length;
    else if (e.key === 'ArrowLeft') n = (i - 1 + onglets.length) % onglets.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = onglets.length - 1;
    if (n < 0) return;
    e.preventDefault();
    choisir(onglets[n]!.cle);
    (rangee.current?.children[n] as HTMLElement | undefined)?.focus();
  };
  return (
    <div
      ref={rangee}
      role="tablist"
      aria-label={libelle}
      className={`onglets${secondaire ? ' onglets-secondaires' : ''}`}
      onKeyDown={clavier}
    >
      {onglets.map((o) => (
        <button
          key={o.cle}
          type="button"
          role="tab"
          aria-selected={o.cle === actif}
          tabIndex={o.cle === actif ? 0 : -1}
          className="onglet"
          onClick={() => choisir(o.cle)}
        >
          {o.libelle}
          {o.nombre !== undefined && <span className="onglet-nombre">{o.nombre}</span>}
        </button>
      ))}
    </div>
  );
}
