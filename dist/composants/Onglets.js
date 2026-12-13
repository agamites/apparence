import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
import { useRef } from 'react';
export function Onglets({ onglets, actif, choisir, secondaire = false, libelle }) {
    const rangee = useRef(null);
    const clavier = (e) => {
        const i = onglets.findIndex((o) => o.cle === actif);
        let n = -1;
        if (e.key === 'ArrowRight')
            n = (i + 1) % onglets.length;
        else if (e.key === 'ArrowLeft')
            n = (i - 1 + onglets.length) % onglets.length;
        else if (e.key === 'Home')
            n = 0;
        else if (e.key === 'End')
            n = onglets.length - 1;
        if (n < 0)
            return;
        e.preventDefault();
        choisir(onglets[n].cle);
        rangee.current?.children[n]?.focus();
    };
    return (_jsx("div", { ref: rangee, role: "tablist", "aria-label": libelle, className: `onglets${secondaire ? ' onglets-secondaires' : ''}`, onKeyDown: clavier, children: onglets.map((o) => (_jsxs("button", { type: "button", role: "tab", "aria-selected": o.cle === actif, tabIndex: o.cle === actif ? 0 : -1, className: "onglet", onClick: () => choisir(o.cle), children: [o.libelle, o.nombre !== undefined && _jsx("span", { className: "onglet-nombre", children: o.nombre })] }, o.cle))) }));
}
