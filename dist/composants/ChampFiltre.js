import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function ChampFiltre({ valeur, changer, nombre, placeholder = 'Filtrer…', libelle, autoFocus, }) {
    return (_jsxs("div", { className: "cf", children: [_jsxs("span", { className: "cf-saisie", children: [_jsx("input", { type: "search", value: valeur, onChange: (e) => changer(e.target.value), onKeyDown: (e) => {
                            if (e.key === 'Escape' && valeur) {
                                e.preventDefault();
                                e.stopPropagation();
                                changer('');
                            }
                        }, placeholder: placeholder, "aria-label": libelle ?? placeholder, autoComplete: "off", spellCheck: false, autoFocus: autoFocus, className: "cf-champ" }), valeur && (_jsx("button", { type: "button", className: "cf-vider", "aria-label": "Vider le filtre", onClick: () => changer(''), children: "\u00D7" }))] }), valeur && nombre !== undefined && (_jsx("span", { className: "cf-compte", role: "status", children: nombre === 0 ? 'aucun résultat' : `${nombre} résultat${nombre > 1 ? 's' : ''}` }))] }));
}
