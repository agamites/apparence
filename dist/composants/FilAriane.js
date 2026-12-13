import { jsx as _jsx } from "react/jsx-runtime";
export function FilAriane({ etapes, naviguer, }) {
    const toutes = [{ libelle: 'Accueil', vers: '/' }, ...etapes];
    const suivre = (vers) => (e) => {
        if (!naviguer || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
            return;
        e.preventDefault();
        naviguer(vers);
    };
    return (_jsx("nav", { className: "ariane", "aria-label": "Fil d'Ariane", children: _jsx("ol", { children: toutes.map((e, i) => {
                const derniere = i === toutes.length - 1;
                return (_jsx("li", { children: derniere || !e.vers ? (_jsx("span", { "aria-current": derniere ? 'page' : undefined, children: e.libelle })) : (_jsx("a", { href: e.vers, onClick: suivre(e.vers), children: e.libelle })) }, i));
            }) }) }));
}
