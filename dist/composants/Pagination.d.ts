/** Numéros affichés : première, dernière et deux de part et d'autre de la page courante ; null = « … ». */
export declare function numerosPages(page: number, pages: number): (number | null)[];
/** Les éléments d'une page (`taille` par page) : petit utilitaire pour les listes paginées côté écran. */
export declare function decouperPage<T>(liste: readonly T[], page: number, taille: number): {
    elements: T[];
    pages: number;
    page: number;
};
export interface PaginationProps {
    page: number;
    pages: number;
    aller: (p: number) => void;
    libelle?: string;
}
export declare function Pagination({ page, pages, aller, libelle }: PaginationProps): import("react").JSX.Element | null;
