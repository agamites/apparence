// Qui est en ligne sur Agamites (1.12.0, demande d'Emmanuel du 13/12) : des jetons ronds aux initiales des joueurs
// connectés, dans l'en-tête du Cadre (et dans le bandeau de la Table de la Plateforme). Le composant signale la présence
// de son joueur à la Plateforme toutes les 30 secondes tant que la page est visible, et reçoit la liste des joueurs vus
// depuis moins de 75 secondes (`POST /api/plateforme/v1/presence`). Tout le monde voit tout le monde, partout.
import { useEffect, useState } from 'react';
import { API_PLATEFORME } from '../session.ts';

export interface Present {
  id: string;
  prenom: string;
  initiales: string;
}

const INTERVALLE_MS = 30_000;

/** Une teinte stable par joueur (la même dans les deux briques), tirée de son identifiant. */
export function teinteDe(id: string): number {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

/** Les joueurs en ligne, tenus à jour : un signal toutes les 30 secondes, et au retour sur l'onglet. */
export function usePresents(actif = true): Present[] {
  const [presents, setPresents] = useState<Present[]>([]);
  useEffect(() => {
    if (!actif) return;
    let vivant = true;
    const signaler = () => {
      if (document.visibilityState !== 'visible') return;
      fetch(`${API_PLATEFORME}/presence`, { method: 'POST', credentials: 'same-origin' })
        .then((r) => (r.ok ? (r.json() as Promise<{ presents: Present[] }>) : null))
        .then((x) => {
          if (vivant && x) setPresents(x.presents);
        })
        .catch(() => {});
    };
    signaler();
    const minuteur = setInterval(signaler, INTERVALLE_MS);
    document.addEventListener('visibilitychange', signaler);
    return () => {
      vivant = false;
      clearInterval(minuteur);
      document.removeEventListener('visibilitychange', signaler);
    };
  }, [actif]);
  return presents;
}

export interface PresentsProps {
  /** Le joueur de la page : son identifiant (ou, à défaut, son prénom), pour ne pas se montrer lui-même. */
  moi?: string;
  nom?: string;
  /** Une liste déjà lue (les tests, ou une page qui la tient elle-même) : le composant ne signale rien. */
  liste?: Present[];
}

/** Les jetons des autres joueurs en ligne ; rien s'il n'y a personne d'autre. */
export function Presents(p: PresentsProps) {
  const lus = usePresents(p.liste === undefined);
  const autres = (p.liste ?? lus).filter((x) => (p.moi ? x.id !== p.moi : x.prenom !== p.nom));
  if (!autres.length) return null;
  const tous = autres.map((x) => x.prenom).join(', ');
  return (
    <span className="presents" role="list" aria-label={`En ligne : ${tous}`}>
      {autres.map((x) => (
        <span
          key={x.id}
          role="listitem"
          className="present"
          title={`${x.prenom} est en ligne`}
          style={{ backgroundColor: `hsl(${teinteDe(x.id)} 45% 38%)` }}
        >
          {x.initiales}
        </span>
      ))}
    </span>
  );
}
