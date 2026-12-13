import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function BoutonAide({ ouvrir, libelle = 'Aide sur cet écran' }) {
    return (_jsx("button", { type: "button", className: "aide-q", "aria-label": libelle, title: libelle, onClick: ouvrir, children: "?" }));
}
export function EntetePage({ titre, aide, actions }) {
    return (_jsxs("div", { className: "entete-page", children: [_jsx("h1", { children: titre }), aide && _jsx(BoutonAide, { ouvrir: aide }), actions && _jsx("div", { className: "barre-outils", children: actions })] }));
}
