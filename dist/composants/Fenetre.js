import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Fenetre — une fenêtre par-dessus la page (boîte de dialogue modale).
 * Échap, la croix ou un clic sur le fond la ferment ; le focus reste dedans tant qu'elle est ouverte, puis revient
 * où il était. Au téléphone, elle prend toute la largeur. Élément `<dialog>` du navigateur : rien à installer.
 *
 * Props :
 * - `titre` : titre de la fenêtre.
 * - `ouverte` : vrai pour l'afficher.
 * - `fermer()` : appelé quand on demande à fermer (le parent passe `ouverte` à faux).
 * - `children` : le contenu.
 * Facultatives :
 * - `actions` : boutons du pied (un seul bouton principal `.bouton`, les autres `.bouton-secondaire`).
 * - `large` : fenêtre plus large (tableaux).
 */
import { useEffect, useRef } from 'react';
export function Fenetre({ titre, ouverte, fermer, children, actions, large }) {
    const boite = useRef(null);
    const fermerRef = useRef(fermer);
    useEffect(() => {
        fermerRef.current = fermer;
    });
    useEffect(() => {
        const d = boite.current;
        if (!d)
            return;
        if (ouverte && !d.open)
            d.showModal();
        else if (!ouverte && d.open)
            d.close();
    }, [ouverte]);
    return (_jsx("dialog", { ref: boite, className: `fenetre${large ? ' fenetre-large' : ''}`, 
        // Échap : le navigateur annule ; on laisse le parent décider (il repasse `ouverte` à faux).
        onCancel: (e) => {
            e.preventDefault();
            fermerRef.current();
        }, 
        // Clic sur le fond (hors de la boîte) : fermer.
        onMouseDown: (e) => {
            if (e.target === boite.current)
                fermerRef.current();
        }, children: ouverte && (_jsxs("div", { className: "fenetre-boite", children: [_jsxs("header", { className: "fenetre-tete", children: [_jsx("h2", { className: "fenetre-titre", children: titre }), _jsx("button", { type: "button", className: "fenetre-fermer", "aria-label": "Fermer", onClick: () => fermerRef.current(), children: "\u00D7" })] }), _jsx("div", { className: "fenetre-corps", children: children }), actions && _jsx("footer", { className: "fenetre-pied", children: actions })] })) }));
}
