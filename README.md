# @agamites/apparence

La charte « Grimoire » et les éléments d'écran communs aux deux briques d'Agamites : la Plateforme (Emmanuel) et la brique Règles (Albert).
Pour le joueur, c'est un seul site : même en-tête, même menu, mêmes couleurs, mêmes boutons. On change ici, et les deux briques suivent (contrat, section 2.1).

## Installer

```
npm install -D https://codeload.github.com/agamites/apparence/tar.gz/ceac6add8a59f089857f31f26991482ad82f428c
```

Le dépôt est public : aucune clé ni aucun `git` ne sont nécessaires, ni en local ni dans une image Docker. L'adresse désigne une version précise (le numéro du commit). Pour passer à une version plus récente, on remplace ce numéro par celui du dernier commit de `main`, indiqué en tête de [l'historique](https://github.com/agamites/apparence/commits/main).

## Utiliser

```tsx
import '@agamites/apparence/charte.css';
import { Cadre, Carte, Champ, Message, appelAvecSession, moi } from '@agamites/apparence';

const joueur = await moi(); // null si personne n'est connecté
if (!joueur || joueur.doit_changer_mot_de_passe) window.location.assign('/');

<Cadre
  brique="regles"
  nom={joueur.nom}
  peutInviter={joueur.peut_inviter}
  profils={joueur.roles}
  naviguer={(chemin) => routeur.aller(chemin)}
>
  <Carte titre="Mes personnages">…</Carte>
</Cadre>;
```

| Élément | Rôle                                                                                                         |
| ------- | ------------------------------------------------------------------------------------------------------------ |
| `Cadre` | en-tête (portrait, « Agamites », menu commun, initiale et prénom, « Se déconnecter »), contenu, pied de page |

Passez `profils={joueur.roles}` au `Cadre` (depuis la 1.3.0) : il sert aux entrées réservées à un profil. Depuis la 1.4.0, « Mondes et PNJ » et « Campagnes » sont ouvertes à tous. Depuis la 1.8.0 (brique Règles en ligne le 12/12/2026), « Personnages », « Objets » et « Bestiaire » sont ouvertes ; « Magie » reste grisée jusqu'à son écran. Depuis la 1.9.0, l'en-tête reste fixe en haut de la page quand on la fait défiler (`.entete` en `position: sticky`). Depuis la 1.10.0, une entrée peut être réservée à plusieurs profils (`reservee_profil: ['admin', 'correcteur']`, fonction `pourProfils`), et « Atelier » (`/regles/atelier`, brique Règles) n'est montrée qu'aux admins et aux correcteurs (contrat v0.10, profil `correcteur`).
| `Carte`, `Vide` | bloc sur vélin avec son titre ; texte d'un bloc encore vide (on le dit, on ne le cache pas) |
| `Champ` | libellé au-dessus, aide et erreur en dessous, reliées au contrôle pour les lecteurs d'écran |
| `Message` | bandeau `reussite` (vert), `alerte` (ambre : signalé) ou `erreur` (rouge : refusé) |
| `moi()` | le joueur connecté, ou `null` |
| `appelAvecSession()` | `fetch` qui, sur un 401, renouvelle le jeton auprès de la Plateforme et recommence une fois |
| `deconnecter()` | ferme la session sur tout le site |
| `MENU` | le menu commun, avec la brique propriétaire de chaque entrée |
| `EntetePage`, `BoutonAide` | (1.11.0) titre, « ? » juste après, bouton principal poussé à droite ; le « ? » rond de 30 px |
| `FilAriane` | (1.11.0) « Accueil › … › page affichée », en tête de chaque écran ; `naviguer` comme pour le `Cadre` |
| `Onglets` | (1.11.0) une seule sorte d'onglets : petites capitales soulignées de rouge, compteur facultatif, variante `secondaire` |
| `ChampFiltre` | (1.11.0) filtrer une liste : loupe, « × » pour vider, nombre de résultats |
| `RechercheChoix` | (1.11.0) remplace un `<select>` de plus d'une quinzaine de choix : on tape, la liste se filtre |
| `Pagination` | (1.11.0) numéros, page courante, « aller à » |
| `Fenetre`, `Confirmer` | (1.11.0) fenêtre par-dessus la page (Échap, croix, fond) ; `Confirmer` remplace `confirm()` du navigateur, bouton rouge par défaut |
| `Repliable` | (1.11.0) une partie qu'on replie : un seul marqueur pour tout le site (▸ rouge qui pivote), `bloc` pour un encadré, `resume` visible replié |
| `Presents` | (1.12.0) qui est en ligne : jetons ronds aux initiales des autres joueurs ; le `Cadre` les montre de lui-même dans l'en-tête (passer `id` pour ne pas s'y voir, `presence={false}` pour l'éteindre) ; il signale la présence à la Plateforme toutes les 30 secondes (`POST /api/plateforme/v1/presence`) |

Les classes CSS (`.bouton`, `.bouton-secondaire`, `.bouton-petit` et `.bouton-danger` depuis la 1.11.0, `.champ-nombre` et `.champ-petit` pour les petits champs, `.lien-bouton`, `.formulaire`, `.colonnes`, `.pile`…) sont décrites dans [CHARTE.md](https://github.com/agamites/plateforme/blob/main/CHARTE.md) (dépôt `plateforme`).

## La version en ligne (depuis la 1.7.0)

Sous « Agamites », l'en-tête écrit en petit la version en ligne de chaque brique (« Plateforme #110 · Règles 3 déc. ») ; au survol, la version complète et l'heure de sa mise en ligne. Le `Cadre` la demande lui-même à la Plateforme (`GET /api/plateforme/v1/versions`) : **rien à faire dans une brique**. C'est le script de mise en ligne du serveur (`deployer.sh`, dépôt `deploiement`) qui la note à chaque mise en ligne : le numéro de la PR quand le dernier changement en vient, sinon la date du dernier changement. Une brique pas encore mise en ligne par ce script n'apparaît pas.

## Les thèmes (depuis la 1.6.0)

Huit palettes d'ambiance (Parchemin, Sylve, Forge et roche, Comté, Sang et cendre, Arcanes, Sanctuaire, Ombre), chacune en clair et en sombre ; « Comme l'appareil » par défaut. Elles redonnent seulement des valeurs aux variables de la charte : **n'écrivez aucune couleur en dur**, passez toujours par une variable (`--parchemin`, `--encre`, `--rubrique`…), et tout écran suit le thème.

- **Le choix est gardé dans le compte** (Plateforme, `PUT /api/plateforme/v1/moi/theme`) et recopié dans le cookie `agamites_theme` (`palette.mode`, lisible par les deux briques). `moi()` pose le thème du compte sur la page ; la bascule ☾/☀ du `Cadre` le change et l'enregistre ; « Mon compte » offre le choix complet.
- **Pour éviter un éclair clair** au chargement, mettez `SCRIPT_THEME` dans un `<script>` du `<head>` de votre page : il pose `data-palette` et `data-mode` sur `<html>` d'après le cookie, avant le premier affichage.
- Une zone qui doit rester sombre quel que soit le thème (une carte, une visionneuse) garde ses propres couleurs fixes.

## Les réglages communs du code

Les consignes communes (`contrats/CONSIGNES.md`, section 3) demandent les mêmes outils dans les deux briques. Leurs réglages vivent ici :

| Outil        | Rôle                                                                                             | Dans la brique                                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| **Prettier** | met le code en forme (120 colonnes, guillemets simples, virgules finales)                        | `.prettierrc.json` contenant `"@agamites/apparence/prettier"`                                            |
| **ESLint**   | signale les erreurs probables (TypeScript, règles des hooks React, `===`, variables inutilisées) | `eslint.config.mjs` : `import agamites from '@agamites/apparence/eslint'; export default [...agamites];` |
| **Vitest**   | lance les tests                                                                                  | `vitest run`                                                                                             |

Le paquet apporte ESLint, Prettier et leurs extensions : rien d'autre à installer. Pour changer une règle pour les deux briques, on la change ici.

## Le menu

Chaque entrée appartient à une brique. Un lien vers l'autre brique recharge la page ; un lien dans sa propre brique passe par `naviguer` (sans rechargement). Une entrée pas encore construite reste visible, grisée, avec « Bientôt ».

**Quand un de tes écrans est prêt**, passe son entrée à `disponible: true` dans [`src/menu.ts`](src/menu.ts), propose la modification, puis publie une nouvelle version (voir plus bas). D'ici là, pour essayer chez toi : `<Cadre menu={…}>`.

Les chemins de la brique Règles sont sous `/regles/` : `/regles/personnages`, `/regles/magie`, `/regles/objets`, `/regles/bestiaire`.

## Le portrait

`Cadre` affiche `/lovecraft.jpg`, que la Plateforme sert à la racine du site : rien à faire en production. En développement local, copie `node_modules/@agamites/apparence/ressources/lovecraft.jpg` dans le dossier `public/` de ta brique.

## Le bandeau du haut reste fixe (depuis la 1.13.0)

Décision d'Emmanuel du 14/12 : dans les deux briques, le bandeau (`.entete`) reste en haut de l'écran et la page glisse dessous. **Exception : la Table** de la Plateforme garde son propre bandeau fin et son mode télé ; elle s'affiche sans le `Cadre`, donc sans ce bandeau, et la règle ne la touche pas. C'est une règle de la charte : `position: sticky` y est marqué `!important`, une brique ne peut pas l'annuler.

Un panneau qui reste collé en haut de l'écran (colonne de filtres, sommaire, rail…) se cale **sous** le bandeau :

```css
.mon-panneau {
  position: sticky;
  top: calc(var(--hauteur-entete) + 12px);
  max-height: calc(100vh - var(--hauteur-entete) - 24px);
}
```

`--hauteur-entete` est tenue à jour par le `Cadre` (hauteur réelle du bandeau, même s'il passe sur deux lignes) ; elle vaut 0 sur une page sans bandeau (une fiche ouverte seule, en fenêtre).

## Publier une version

```
npm run verifier                     # construit dist/ et lance les tests
npm version minor --no-git-tag-version   # ou patch : met à jour le numéro de version
git add -A && git commit -m "…" && git push
```

Le dossier `dist/` est versionné : c'est lui qu'installent les deux briques. Chaque brique passe ensuite à la nouvelle version en changeant le numéro de commit dans son `package.json`.

## Les composants communs (depuis la 1.11.0)

Décision d'Emmanuel du 13 décembre 2026 : les deux briques se ressemblent en reprenant **les composants des écrans de la brique Règles**, plus aboutis, désormais ici. Leurs classes CSS gardent les noms qu'elles avaient chez Règles (`.fenetre`, `.onglet`, `.cf`, `.rc`, `.pg`, `.ariane`, `.aide-q`, `.entete-page`) : une brique qui les définit encore chez elle ne change pas d'aspect, et peut retirer sa copie quand elle importe ceux d'ici. Le tiroir d'aide reste propre à chaque brique (chacune lit son mode d'emploi) : seul le bouton « ? » est commun.

Règles d'usage : un seul `h1` par page, dans `EntetePage` ; un `FilAriane` au-dessus ; jamais `confirm()` (prendre `Confirmer`) ; une liste de plus d'une quinzaine de choix passe par `RechercheChoix` ; une partie repliable passe par `Repliable` ; les suppressions par `.bouton-danger` ; arrondis de 3 px pour les boutons et les champs, 4 px pour les encadrés, en pastille (`999px`) seulement pour les filtres. « Magie » reste grisée dans le menu : Albert l'ouvrira quand l'écran sera prêt.
