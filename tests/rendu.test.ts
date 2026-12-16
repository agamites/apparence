// Le cadre se rend côté serveur sans erreur, avec le bon menu selon le joueur et la page.
import assert from 'node:assert/strict';
import { test } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Cadre, MENU, entreeActive, texteVersions } from '../dist/index.js';

const rendre = (props: Record<string, unknown>) =>
  renderToStaticMarkup(createElement(Cadre, { brique: 'regles', nom: 'albert', ...props } as never, 'contenu'));

test("l'entrée active est la plus précise", () => {
  assert.equal(entreeActive('/')?.cle, 'accueil');
  assert.equal(entreeActive('/regles/magie/sorts/42')?.cle, 'magie');
  assert.equal(entreeActive('/inconnu'), undefined);
});

test('« Joueurs » seulement pour ceux qui peuvent inviter', () => {
  assert.doesNotMatch(rendre({}), /Joueurs/);
  assert.match(rendre({ peutInviter: true }), /href="\/joueurs"/);
});

test('« Atelier » seulement pour les admins et les correcteurs (1.10.0)', () => {
  assert.doesNotMatch(rendre({ profils: [] }), /Atelier/);
  assert.doesNotMatch(rendre({ profils: ['mj'] }), /Atelier/);
  assert.match(rendre({ profils: ['admin'] }), /href="\/regles\/atelier"/);
  assert.match(rendre({ profils: ['correcteur'] }), /href="\/regles\/atelier"/);
});

test('une entrée pas encore construite est grisée, sans lien', () => {
  const menu = MENU.map((e) => (e.cle === 'magie' ? { ...e, disponible: false } : e));
  assert.match(rendre({ menu, chemin: '/' }), /<span class="bientot" title="Bientôt">Magie<\/span>/);
  const html = rendre({ chemin: '/' });
  // Magie ouverte depuis la 1.14.0 (16/12/2026).
  assert.match(html, /<a href="\/regles\/magie">Magie<\/a>/);
  // Ouvertes depuis la 1.8.0 (brique Règles en ligne le 12/12/2026).
  assert.match(html, /<a href="\/regles\/bestiaire">Bestiaire<\/a>/);
  assert.match(html, /<a href="\/" aria-current="page">Accueil<\/a>/);
});

test('une entrée rendue disponible devient un lien, souligné sur sa page', () => {
  const menu = MENU.map((e) => (e.cle === 'magie' ? { ...e, disponible: true } : e));
  const html = rendre({ menu, chemin: '/regles/magie' });
  assert.match(html, /<a href="\/regles\/magie" aria-current="page">Magie<\/a>/);
  assert.match(html, />A<\/span><span>albert<\/span>/);
});

test('le prénom mène à « Mon compte »', () => {
  assert.match(
    rendre({ chemin: '/compte' }),
    /<a class="compte-lien" href="\/compte" title="Mon compte" aria-current="page">/,
  );
});

test('« Mondes et PNJ » et « Campagnes » pour tous', () => {
  assert.match(rendre({}), /href="\/mondes"/);
  assert.match(rendre({}), /href="\/campagnes"/);
});

test('le thème se lit et s’écrit « palette.mode », et un cookie abîmé retombe sur le défaut', async () => {
  const { lireTheme, ecrireTheme, SCRIPT_THEME } = await import('../dist/index.js');
  assert.deepEqual(lireTheme('sylve.sombre'), { palette: 'sylve', mode: 'sombre' });
  assert.deepEqual(lireTheme('inconnue.noir'), { palette: 'parchemin', mode: 'auto' });
  assert.deepEqual(lireTheme(undefined), { palette: 'parchemin', mode: 'auto' });
  assert.equal(ecrireTheme({ palette: 'sang-cendre', mode: 'clair' }), 'sang-cendre.clair');
  assert.match(SCRIPT_THEME, /agamites_theme/);
});

test('le cadre porte la bascule clair/sombre', () => {
  assert.match(rendre({}), /class="bascule-mode"/);
});

test('chaque palette a ses valeurs en clair et en sombre dans la charte', async () => {
  const { readFileSync } = await import('node:fs');
  const { PALETTES } = await import('../dist/index.js');
  const css = readFileSync(new URL('../dist/charte.css', import.meta.url), 'utf8');
  for (const p of PALETTES) {
    assert.match(css, new RegExp(`\\[data-palette='${p.id}'\\] \\{`));
    assert.match(css, new RegExp(`\\[data-palette='${p.id}'\\]\\[data-mode='sombre'\\]`));
  }
});

test('la version en ligne sous « Agamites » (1.7.0) : celle de chaque brique qui en a une', () => {
  const plateforme = { court: '#110', long: 'PR #110 (e6c5ada), en ligne depuis le 4 déc. à 15:58' };
  const html = rendre({ versions: { plateforme, regles: null } });
  assert.match(
    html,
    /<small class="marque-version" title="Plateforme : PR #110 \(e6c5ada\), en ligne depuis le 4 déc. à 15:58">Plateforme #110<\/small>/,
  );
  assert.equal(
    texteVersions({ plateforme, regles: { court: '3 déc.', long: '85579cc, du 3 déc.' } })?.court,
    'Plateforme #110 · Règles 3 déc.',
  );
  assert.doesNotMatch(rendre({ versions: null }), /marque-version/);
});

test('qui est en ligne (1.12.0) : les autres en jetons aux initiales, pas soi-même ; rien s’il n’y a personne', async () => {
  const { Presents } = await import('../dist/index.js');
  const liste = [
    { id: 'a', prenom: 'Albert', initiales: 'Al' },
    { id: 'e', prenom: 'Emmanuel', initiales: 'Em' },
  ];
  const html = renderToStaticMarkup(createElement(Presents, { moi: 'e', liste }));
  assert.match(html, /aria-label="En ligne : Albert"/);
  assert.match(html, />Al</);
  assert.doesNotMatch(html, />Em</);
  assert.equal(renderToStaticMarkup(createElement(Presents, { moi: 'e', liste: [liste[1]!] })), '');
  // Le Cadre les porte dans l'en-tête, sauf si on l'éteint (côté serveur, rien n'est encore lu : pas de jeton).
  assert.doesNotMatch(rendre({ presence: false }), /class="presents"/);
});

test('le bandeau du haut reste fixe, et une brique ne peut pas l’annuler (14/12)', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../src/charte.css', import.meta.url), 'utf8');
  const bloc = /\n\.entete \{([^}]*)\}/.exec(css)?.[1] ?? '';
  assert.match(bloc, /position: sticky !important;/);
  assert.match(bloc, /top: 0 !important;/);
  assert.match(css, /--hauteur-entete: 0px;/);
  assert.match(rendre({}), /<header class="entete">/);
});
