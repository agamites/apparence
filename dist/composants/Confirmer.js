import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Fenetre } from "./Fenetre.js";
export function Confirmer({ ouverte, titre, children, confirmer, annuler, libelle = 'Supprimer', danger = true, }) {
    return (_jsx(Fenetre, { titre: titre, ouverte: ouverte, fermer: annuler, actions: _jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "bouton bouton-secondaire", onClick: annuler, children: "Annuler" }), _jsx("button", { type: "button", className: `bouton${danger ? ' bouton-danger' : ''}`, onClick: confirmer, children: libelle })] }), children: children }));
}
