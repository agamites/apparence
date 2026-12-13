/** Forme de comparaison : minuscules, sans accents ni espaces superflus (« Élfe  Gris » → « elfe gris »). */
export declare function normaliser(texte: string): string;
/** Vrai si chaque mot de la requête apparaît dans l'un des textes (accents et casse ignorés). */
export declare function correspond(requete: string, ...textes: (string | null | undefined)[]): boolean;
/**
 * Éléments qui correspondent à la requête, les plus pertinents d'abord : libellé qui commence par la requête, puis un
 * mot du libellé qui commence par elle, puis le reste. À pertinence égale, l'ordre d'origine est gardé.
 */
export declare function filtrerOptions<T>(options: readonly T[], requete: string, libelle: (o: T) => string, autres?: (o: T) => (string | null | undefined)[]): T[];
/**
 * Fabrique une fonction `chercher` pour `RechercheChoix` à partir d'une liste déjà chargée.
 * Ex. : `chercher={chercherDans(races, (r) => r.nom, (r) => [r.vo])}`.
 */
export declare function chercherDans<T>(liste: readonly T[], libelle: (o: T) => string, autres?: (o: T) => (string | null | undefined)[], limite?: number): (q: string) => Promise<T[]>;
/** Découpe un libellé autour de la première occurrence de la requête (pour la surligner), accents ignorés. */
export declare function decouper(libelle: string, requete: string): {
    avant: string;
    trouve: string;
    apres: string;
} | null;
