export interface EtapeAriane {
    libelle: string;
    vers?: string;
}
export declare function FilAriane({ etapes, naviguer, }: {
    etapes: readonly EtapeAriane[];
    naviguer?: (chemin: string) => void;
}): import("react").JSX.Element;
