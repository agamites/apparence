import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { MENU, entreeActive, pourProfils } from "./menu.js";
import { API_PLATEFORME, deconnecter } from "./session.js";
import { Presents } from "./composants/Presents.js";
import { EVENEMENT_THEME, enregistrerTheme, modeAffiche, themeDuCookie } from "./theme.js";
/** Ce que l'en-tête écrit sous « Agamites », et son survol ; rien tant qu'aucune brique n'a de version notée. */
export function texteVersions(v) {
    const lignes = [];
    if (v?.plateforme)
        lignes.push(['Plateforme', v.plateforme]);
    if (v?.regles)
        lignes.push(['Règles', v.regles]);
    if (!lignes.length)
        return null;
    return {
        court: lignes.map(([nom, x]) => `${nom} ${x.court}`).join(' · '),
        long: lignes.map(([nom, x]) => `${nom} : ${x.long}`).join('\n'),
    };
}
// Lue une fois par page : elle ne change qu'à une mise en ligne, qui demande de toute façon de recharger.
let versionsLues = null;
function lireVersions() {
    versionsLues ??= fetch(`${API_PLATEFORME}/versions`, { credentials: 'same-origin' })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
    return versionsLues;
}
/** Le portrait de Lovecraft : la Plateforme le sert à la racine du site, pour les deux briques. */
export const PORTRAIT = '/lovecraft.jpg';
/** L'en-tête avec le menu commun, le contenu de la page, puis le pied de page. */
export function Cadre(p) {
    const menu = p.menu ?? MENU;
    const chemin = p.chemin ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
    const active = entreeActive(chemin, menu);
    const [theme, setTheme] = useState(themeDuCookie);
    const [versionsLuesIci, setVersions] = useState(null);
    const donnees = p.versions !== undefined ? p.versions : versionsLuesIci;
    useEffect(() => {
        if (p.versions !== undefined)
            return;
        let actif = true;
        void lireVersions().then((v) => actif && setVersions(v));
        return () => {
            actif = false;
        };
    }, [p.versions]);
    const versions = texteVersions(donnees);
    useEffect(() => {
        const suivre = (e) => setTheme(e.detail);
        addEventListener(EVENEMENT_THEME, suivre);
        return () => removeEventListener(EVENEMENT_THEME, suivre);
    }, []);
    // La hauteur du bandeau, publiée dans --hauteur-entete (sur :root) : les panneaux collés en haut de l'écran s'y
    // calent (top: var(--hauteur-entete)) au lieu de passer sous le bandeau. Elle suit le bandeau s'il passe sur deux
    // lignes (écran étroit, jetons de présence).
    const bandeau = useRef(null);
    useEffect(() => {
        const b = bandeau.current;
        if (!b || typeof ResizeObserver === 'undefined')
            return;
        const publier = () => document.documentElement.style.setProperty('--hauteur-entete', `${Math.ceil(b.getBoundingClientRect().height)}px`);
        publier();
        const o = new ResizeObserver(publier);
        o.observe(b);
        return () => {
            o.disconnect();
            document.documentElement.style.removeProperty('--hauteur-entete');
        };
    }, []);
    const sombre = modeAffiche(theme) === 'sombre';
    const basculer = () => {
        const t = { ...theme, mode: sombre ? 'clair' : 'sombre' };
        setTheme(t);
        void enregistrerTheme(t);
    };
    const suivre = (cible, brique) => (e) => {
        if (!p.naviguer || brique !== p.brique || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)
            return;
        e.preventDefault();
        p.naviguer(cible);
    };
    return (_jsxs(_Fragment, { children: [_jsxs("header", { className: "entete", ref: bandeau, children: [_jsxs("a", { className: "marque", href: "/", onClick: suivre('/', 'plateforme'), children: [_jsx("img", { className: "portrait", src: PORTRAIT, alt: "", width: 32, height: 39 }), _jsxs("span", { className: "marque-texte", children: [_jsx("span", { children: "Agamites" }), versions && (_jsx("small", { className: "marque-version", title: versions.long, children: versions.court }))] })] }), _jsx("nav", { className: "menu", "aria-label": "Menu principal", children: menu
                            .filter((e) => !e.reservee_inviteurs || p.peutInviter)
                            .filter((e) => pourProfils(e, p.profils))
                            .map((e) => e.disponible ? (_jsx("a", { href: e.chemin, "aria-current": active?.cle === e.cle ? 'page' : undefined, onClick: suivre(e.chemin, e.brique), children: e.texte }, e.cle)) : (_jsx("span", { className: "bientot", title: "Bient\u00F4t", children: e.texte }, e.cle))) }), _jsxs("div", { className: "compte", children: [p.presence !== false && _jsx(Presents, { ...(p.id ? { moi: p.id } : {}), nom: p.nom }), _jsx("button", { type: "button", className: "bascule-mode", onClick: basculer, title: sombre ? 'Passer en clair' : 'Passer en sombre', "aria-label": sombre ? 'Passer en clair' : 'Passer en sombre', children: sombre ? '☀' : '☾' }), _jsxs("a", { className: "compte-lien", href: "/compte", title: "Mon compte", "aria-current": chemin === '/compte' ? 'page' : undefined, onClick: suivre('/compte', 'plateforme'), children: [_jsx("span", { className: "initiale", "aria-hidden": "true", children: p.nom.slice(0, 1).toUpperCase() }), _jsx("span", { children: p.nom })] }), _jsx("button", { type: "button", className: "lien-bouton", onClick: p.surDeconnexion ??
                                    (() => {
                                        void deconnecter();
                                    }), children: "Se d\u00E9connecter" })] })] }), _jsx("main", { className: "page", children: p.children }), _jsx(Pied, {})] }));
}
export function Pied() {
    return (_jsxs("footer", { className: "pied", children: [_jsxs("span", { children: [_jsx("img", { className: "portrait", src: PORTRAIT, alt: "", width: 26, height: 32 }), "Agamites \u00B7 d\u00E9di\u00E9 \u00E0 H. P. Lovecraft"] }), _jsx("span", { children: "Acc\u00E8s sur invitation" })] }));
}
