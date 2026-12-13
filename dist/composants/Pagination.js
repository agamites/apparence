import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Pagination — se déplacer entre les pages d'une liste. À placer EN HAUT ET EN BAS de la liste (règle d'Albert).
 * Première, précédente, numéros (la première, la dernière et deux de part et d'autre de la courante), suivante,
 * dernière, et un champ « Page » pour sauter directement à une page (Entrée ou « Aller »).
 * Rien n'est affiché s'il n'y a qu'une page.
 *
 * Props :
 * - `page` : la page affichée (à partir de 1).
 * - `pages` : le nombre de pages.
 * - `aller(p)` : appelé avec la page demandée (déjà ramenée entre 1 et `pages`).
 * Facultative : `libelle` (« Pages » par défaut, pour distinguer le haut et le bas aux lecteurs d'écran).
 */
import { useState } from 'react';
/** Numéros affichés : première, dernière et deux de part et d'autre de la page courante ; null = « … ». */
export function numerosPages(page, pages) {
    const garder = new Set([1, pages, ...[-2, -1, 0, 1, 2].map((d) => page + d)].filter((p) => p >= 1 && p <= pages));
    const tries = [...garder].sort((a, b) => a - b);
    return tries.flatMap((p, i) => (i > 0 && p - tries[i - 1] > 1 ? [null, p] : [p]));
}
/** Les éléments d'une page (`taille` par page) : petit utilitaire pour les listes paginées côté écran. */
export function decouperPage(liste, page, taille) {
    const pages = Math.max(1, Math.ceil(liste.length / taille));
    const p = Math.min(pages, Math.max(1, page));
    return { elements: liste.slice((p - 1) * taille, p * taille), pages, page: p };
}
export function Pagination({ page, pages, aller, libelle = 'Pages' }) {
    const [saisie, setSaisie] = useState('');
    if (pages <= 1)
        return null;
    const vers = (p) => aller(Math.min(pages, Math.max(1, p)));
    const bouton = (p, texte, nom, inactif) => (_jsx("button", { type: "button", className: "pg-bouton", "aria-label": nom, disabled: inactif, onClick: () => vers(p), children: texte }));
    return (_jsxs("nav", { className: "pg", "aria-label": libelle, children: [_jsxs("span", { className: "pg-numeros", children: [bouton(1, '«', 'Première page', page <= 1), bouton(page - 1, '‹', 'Page précédente', page <= 1), numerosPages(page, pages).map((p, i) => p === null ? (_jsx("span", { className: "pg-ellipse", "aria-hidden": "true", children: "\u2026" }, `e${i}`)) : p === page ? (_jsx("span", { className: "pg-courante", "aria-current": "page", children: p }, p)) : (_jsx("span", { children: bouton(p, p, `Page ${p}`, false) }, p))), bouton(page + 1, '›', 'Page suivante', page >= pages), bouton(pages, '»', 'Dernière page', page >= pages)] }), _jsxs("form", { className: "pg-aller", onSubmit: (e) => {
                    e.preventDefault();
                    const n = Number(saisie);
                    if (saisie && Number.isFinite(n))
                        vers(Math.round(n));
                    setSaisie('');
                }, children: [_jsxs("label", { children: ["Page", ' ', _jsx("input", { type: "number", inputMode: "numeric", min: 1, max: pages, value: saisie, onChange: (e) => setSaisie(e.target.value), placeholder: `${page} / ${pages}`, className: "pg-champ" })] }), _jsx("button", { type: "submit", className: "pg-bouton", children: "Aller" })] })] }));
}
