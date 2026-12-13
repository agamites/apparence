import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * RechercheChoix — chercher puis prendre, au fil de la frappe. Composant commun à toutes les briques d'Albert.
 *
 * Un champ ; dès la première lettre, un menu déroulant montre les résultats sous le champ, mis à jour à chaque
 * frappe (jamais de bouton « Chercher »). Accents et majuscules ignorés (côté serveur, ou avec `chercherDans`).
 * Clavier : ↓ ↑ pour se déplacer, Entrée pour prendre, Échap pour fermer, Début et Fin. Au doigt : on touche le résultat.
 * Modèle : la recherche de sorts de Gestion à Dédé (RechercheChoix + ChoixRecherche).
 *
 * Props :
 * - `chercher(q)` : renvoie les résultats de la requête (appel d'API ou `chercherDans(liste, …)`). Les réponses
 *   arrivées en retard sont ignorées : seule compte la dernière frappe.
 * - `rendu(t, q)` : ce qu'affiche une ligne du menu ; `q` sert à surligner (voir `Surligne`).
 * - `choisir(t)` : appelé quand on prend un résultat.
 * - `placeholder` : texte d'invite du champ.
 * Facultatives :
 * - `valeur` : texte affiché dans le champ quand on ne tape pas (le choix courant, ex. « Demi-elfe »). Sans elle, le
 *   champ se vide après chaque choix (ajout à une liste).
 * - `cle(t)` : clé React d'un résultat (par défaut sa position).
 * - `libelle` : nom du champ pour les lecteurs d'écran (par défaut le placeholder).
 * - `min` : nombre de lettres avant de chercher (1 par défaut ; 0 = le menu s'ouvre dès qu'on entre dans le champ).
 * - `exclure(t)` : résultats à ne pas proposer (déjà choisis…).
 * - `vide` : texte quand rien ne correspond.
 * - `id`, `desactive`, `invalide`, `autoFocus`.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { decouper } from "./recherche.js";
export function RechercheChoix({ chercher, rendu, choisir, placeholder = 'Rechercher…', valeur, cle, libelle, min = 1, exclure, vide = 'Rien ne correspond.', id, desactive, invalide, autoFocus, }) {
    const autoId = useId();
    const champId = id ?? autoId;
    const listeId = `${champId}-resultats`;
    const [saisie, setSaisie] = useState(null); // null = on ne tape pas
    const [ouvert, setOuvert] = useState(false);
    const [resultats, setResultats] = useState([]);
    const [chargement, setChargement] = useState(false);
    const [actif, setActif] = useState(0);
    const champ = useRef(null);
    const liste = useRef(null);
    const numero = useRef(0); // pour ignorer les réponses arrivées après une frappe plus récente
    // La fonction de recherche change souvent (fonction fléchée du parent) : on ne relance que sur la saisie.
    const fonction = useRef(chercher);
    useEffect(() => {
        fonction.current = chercher;
    });
    const requete = saisie ?? '';
    const pret = ouvert && requete.trim().length >= min;
    useEffect(() => {
        if (!pret)
            return;
        const n = ++numero.current;
        const minuteur = setTimeout(() => {
            setChargement(true);
            fonction
                .current(requete)
                .then((r) => {
                if (n === numero.current)
                    setResultats(Array.isArray(r) ? r : []);
            })
                .catch(() => {
                if (n === numero.current)
                    setResultats([]);
            })
                .finally(() => {
                if (n === numero.current)
                    setChargement(false);
            });
        }, requete ? 150 : 0);
        return () => clearTimeout(minuteur);
    }, [requete, pret]);
    // Le menu est en position fixe sous le champ : jamais rogné par un bloc à défilement ni par une fenêtre.
    const [position, setPosition] = useState(null);
    useEffect(() => {
        if (!pret)
            return;
        const placer = () => {
            const r = champ.current?.getBoundingClientRect();
            if (!r)
                return;
            // Pas assez de place dessous (clavier du téléphone) : le menu s'ouvre au-dessus.
            const haut = window.innerHeight - r.bottom < 180 && r.top > window.innerHeight - r.bottom;
            setPosition({ top: haut ? r.top - 4 : r.bottom + 4, left: r.left, width: r.width, haut });
        };
        placer();
        window.addEventListener('scroll', placer, true);
        window.addEventListener('resize', placer);
        return () => {
            window.removeEventListener('scroll', placer, true);
            window.removeEventListener('resize', placer);
        };
    }, [pret]);
    const proposes = exclure ? resultats.filter((x) => !exclure(x)) : resultats;
    const fermer = () => {
        setSaisie(null);
        setOuvert(false);
        setResultats([]);
        numero.current++;
    };
    const prendre = (t) => {
        choisir(t);
        fermer();
    };
    const deplacer = (i) => {
        const n = Math.max(0, Math.min(proposes.length - 1, i));
        setActif(n);
        liste.current?.children[n]?.scrollIntoView({ block: 'nearest' });
    };
    const ouvrir = () => {
        setOuvert(true);
        setActif(0);
        if (saisie === null)
            setSaisie('');
    };
    const clavier = (e) => {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                if (pret)
                    deplacer(actif + 1);
                else
                    ouvrir();
                break;
            case 'ArrowUp':
                e.preventDefault();
                if (pret)
                    deplacer(actif - 1);
                break;
            case 'Home':
                if (pret && proposes.length) {
                    e.preventDefault();
                    deplacer(0);
                }
                break;
            case 'End':
                if (pret && proposes.length) {
                    e.preventDefault();
                    deplacer(proposes.length - 1);
                }
                break;
            case 'Enter':
                // Menu ouvert : Entrée prend le résultat actif au lieu d'envoyer le formulaire.
                if (pret) {
                    e.preventDefault();
                    const t = proposes[actif];
                    if (t !== undefined)
                        prendre(t);
                }
                break;
            case 'Escape':
                if (ouvert) {
                    e.preventDefault();
                    e.stopPropagation(); // ne ferme pas la fenêtre qui contient le champ
                    fermer();
                }
                break;
        }
    };
    const activeId = pret && proposes[actif] !== undefined ? `${champId}-r${actif}` : undefined;
    return (_jsxs("div", { className: "rc", "data-ouvert": pret || undefined, children: [_jsx("input", { ref: champ, id: champId, type: "text", role: "combobox", "aria-expanded": pret, "aria-controls": listeId, "aria-autocomplete": "list", "aria-activedescendant": activeId, "aria-label": libelle ?? placeholder, "aria-invalid": invalide || undefined, autoComplete: "off", spellCheck: false, autoFocus: autoFocus, disabled: desactive, className: "rc-champ", placeholder: placeholder, value: saisie ?? valeur ?? '', onChange: (e) => {
                    setSaisie(e.target.value);
                    setOuvert(true);
                    setActif(0);
                }, onFocus: (e) => {
                    e.currentTarget.select();
                    if (min === 0)
                        ouvrir();
                }, onClick: () => !ouvert && min === 0 && ouvrir(), onBlur: fermer, onKeyDown: clavier }), _jsx("span", { className: "rc-loupe", "aria-hidden": "true" }), pret && (_jsx("ul", { id: listeId, ref: liste, role: "listbox", "aria-label": libelle ?? placeholder, "aria-busy": chargement, className: "rc-menu", style: position
                    ? {
                        top: position.top,
                        left: position.left,
                        width: position.width,
                        transform: position.haut ? 'translateY(-100%)' : undefined,
                    }
                    : { visibility: 'hidden' }, children: proposes.length === 0 ? (_jsx("li", { className: "rc-vide", role: "presentation", children: chargement ? 'Recherche…' : vide })) : (proposes.map((t, i) => (_jsx("li", { id: `${champId}-r${i}`, role: "option", "aria-selected": i === actif, "data-actif": i === actif || undefined, className: "rc-option", 
                    // mousedown (aussi émis au toucher) : prendre avant que le champ ne perde le focus et ne ferme le menu.
                    onMouseDown: (e) => {
                        e.preventDefault();
                        prendre(t);
                    }, onMouseEnter: () => setActif(i), children: rendu(t, requete) }, cle ? cle(t) : i)))) }))] }));
}
/** Surligne dans `texte` la partie qui correspond à `requete` (accents ignorés). Pour les `rendu` de RechercheChoix. */
export function Surligne({ texte, requete }) {
    const m = decouper(texte, requete);
    if (!m)
        return _jsx(_Fragment, { children: texte });
    return (_jsxs(_Fragment, { children: [m.avant, _jsx("mark", { children: m.trouve }), m.apres] }));
}
/** Une ligne de résultat type : libellé surligné, détail en petit dessous (ex. nom anglais, source). */
export function LigneResultat({ texte, requete, detail }) {
    return (_jsxs(_Fragment, { children: [_jsx("span", { className: "rc-libelle", children: _jsx(Surligne, { texte: texte, requete: requete }) }), detail && _jsx("span", { className: "rc-detail", children: detail })] }));
}
