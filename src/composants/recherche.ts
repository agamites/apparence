// Outils de recherche communs : comparaison sans accents ni majuscules, tri par pertinence, surlignage.
// Repris de Gestion à Dédé (src/lib/recherche.ts), pour que toutes les briques d'Albert cherchent de la même façon.

/** Forme de comparaison : minuscules, sans accents ni espaces superflus (« Élfe  Gris » → « elfe gris »). */
export function normaliser(texte: string): string {
  return texte
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Vrai si chaque mot de la requête apparaît dans l'un des textes (accents et casse ignorés). */
export function correspond(requete: string, ...textes: (string | null | undefined)[]): boolean {
  const mots = normaliser(requete).split(' ').filter(Boolean);
  if (mots.length === 0) return true;
  const cible = normaliser(textes.filter(Boolean).join(' '));
  return mots.every((m) => cible.includes(m));
}

/**
 * Éléments qui correspondent à la requête, les plus pertinents d'abord : libellé qui commence par la requête, puis un
 * mot du libellé qui commence par elle, puis le reste. À pertinence égale, l'ordre d'origine est gardé.
 */
export function filtrerOptions<T>(
  options: readonly T[],
  requete: string,
  libelle: (o: T) => string,
  autres: (o: T) => (string | null | undefined)[] = () => [],
): T[] {
  const q = normaliser(requete);
  if (!q) return [...options];
  const rang = (o: T): number => {
    const l = normaliser(libelle(o));
    if (l.startsWith(q)) return 0;
    if (l.split(/[\s'’-]+/).some((mot) => mot.startsWith(q))) return 1;
    return 2;
  };
  return options
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => correspond(requete, libelle(o), ...autres(o)))
    .map((x) => ({ ...x, r: rang(x.o) }))
    .sort((a, b) => a.r - b.r || a.i - b.i)
    .map((x) => x.o);
}

/**
 * Fabrique une fonction `chercher` pour `RechercheChoix` à partir d'une liste déjà chargée.
 * Ex. : `chercher={chercherDans(races, (r) => r.nom, (r) => [r.vo])}`.
 */
export function chercherDans<T>(
  liste: readonly T[],
  libelle: (o: T) => string,
  autres?: (o: T) => (string | null | undefined)[],
  limite = 30,
): (q: string) => Promise<T[]> {
  return (q) => Promise.resolve(filtrerOptions(liste, q, libelle, autres).slice(0, limite));
}

/** Découpe un libellé autour de la première occurrence de la requête (pour la surligner), accents ignorés. */
export function decouper(libelle: string, requete: string): { avant: string; trouve: string; apres: string } | null {
  const q = normaliser(requete);
  if (!q) return null;
  // Normalisation caractère par caractère : garde la correspondance des positions.
  let norm = '';
  const debutDe: number[] = [];
  for (let i = 0; i < libelle.length; i++) {
    const n = libelle[i]!.normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase();
    for (let k = 0; k < n.length; k++) debutDe.push(i);
    norm += n;
  }
  const pos = norm.replace(/\s/g, ' ').indexOf(q);
  if (pos < 0) return null;
  const debut = debutDe[pos]!;
  const fin = debutDe[pos + q.length - 1]! + 1;
  return { avant: libelle.slice(0, debut), trouve: libelle.slice(debut, fin), apres: libelle.slice(fin) };
}
