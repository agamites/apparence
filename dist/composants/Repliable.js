import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Repliable(p) {
    return (_jsxs("details", { className: `repliable${p.bloc ? ' repliable-bloc' : ''}`, open: p.ouvert, children: [_jsxs("summary", { children: [_jsx("span", { className: "repliable-titre", children: p.titre }), p.resume && _jsx("span", { className: "repliable-resume", children: p.resume })] }), _jsx("div", { className: "repliable-corps", children: p.children })] }));
}
