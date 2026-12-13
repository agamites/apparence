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
export declare function Onglets({ onglets, actif, choisir, secondaire, libelle }: OngletsProps): import("react").JSX.Element;
