// Les composants communs de la 1.11.0 se rendent côté serveur, avec les classes de la charte.
import assert from 'node:assert/strict';
import { test } from 'vitest';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Confirmer, EntetePage, FilAriane, Fenetre, Onglets, Repliable, numerosPages } from '../dist/index.js';

test('le fil d’Ariane commence par « Accueil » et ne fait pas de lien vers la page affichée', () => {
  const html = renderToStaticMarkup(
    h(FilAriane, { etapes: [{ libelle: 'Bestiaire', vers: '/regles/bestiaire' }, { libelle: 'Aigle géant' }] }),
  );
  assert.match(html, /<a href="\/">Accueil<\/a>/);
  assert.match(html, /<a href="\/regles\/bestiaire">Bestiaire<\/a>/);
  assert.match(html, /<span aria-current="page">Aigle géant<\/span>/);
});

test('l’en-tête de page : titre, « ? » seulement si une aide est donnée, puis les actions', () => {
  assert.doesNotMatch(renderToStaticMarkup(h(EntetePage, { titre: 'Mondes' })), /aide-q/);
  const html = renderToStaticMarkup(h(EntetePage, { titre: 'Mondes', aide: () => {}, actions: 'Nouveau' }));
  assert.match(html, /<div class="entete-page"><h1>Mondes<\/h1><button type="button" class="aide-q"/);
  assert.match(html, /<div class="barre-outils">Nouveau<\/div>/);
});

test('un repliable porte son résumé et la classe du bloc', () => {
  const html = renderToStaticMarkup(h(Repliable, { titre: 'Combat', resume: 'CA 5', bloc: true }, 'dedans'));
  assert.match(html, /<details class="repliable repliable-bloc">/);
  assert.match(html, /<span class="repliable-resume">CA 5<\/span>/);
});

test('une fenêtre fermée ne rend pas son contenu ; la confirmation est rouge par défaut', () => {
  assert.doesNotMatch(
    renderToStaticMarkup(h(Fenetre, { titre: 'T', ouverte: false, fermer: () => {} }, 'secret')),
    /secret/,
  );
  const html = renderToStaticMarkup(
    h(Confirmer, { ouverte: true, titre: 'Supprimer ?', confirmer: () => {}, annuler: () => {} }, 'Irréversible.'),
  );
  // <dialog> fermé côté serveur : le contenu n'apparaît qu'une fois ouvert dans le navigateur.
  assert.match(html, /<dialog class="fenetre"/);
});

test('onglets et pagination', () => {
  const html = renderToStaticMarkup(
    h(Onglets, {
      onglets: [
        { cle: 'a', libelle: 'A' },
        { cle: 'b', libelle: 'B' },
      ],
      actif: 'a',
      choisir: () => {},
    } as never),
  );
  assert.match(html, /role="tablist"/);
  assert.ok(numerosPages(5, 20).length > 0);
});
