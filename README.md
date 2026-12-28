# Mezan — Prise de mesures + Patron de coupe

Application complète d'atelier de couture (accès client, suivi, livraisons)
avec génération automatique du patron de coupe à partir des mesures déjà
saisies dans chaque fiche — artisanal (djellaba, caftan, takchita, gandoura,
abaya, burnous...) et moderne (chemise, robe, pantalon, jupe, costume...),
hommes, femmes, enfants.

## Fonctionnalités

**Côté atelier (Mezan, inchangé) :**
- Comptes multi-ateliers (identifiant + mot de passe, données séparées par compte)
- Fiche client : genre, style, vêtement, mesures (avec silhouette interactive),
  tissu, prix/avance/reste, notes, photos
- Suivi des clients (recherche, solde dû, historique des fiches)
- Suivi des livraisons (retards, échéances proches, rappel WhatsApp/appel)
- Export Excel de tous les clients, sauvegarde/restauration JSON

**Nouveau — Patron de coupe automatique :**
- Bouton « 🧵 Patron de coupe » sur chaque fiche : génère devant, dos,
  manches, capuche, col/parementure, poches (et pantalon pour jabador/costume)
  **directement à partir des mesures déjà enregistrées pour ce client**,
  sans ressaisie
- Couvre tous les vêtements du catalogue Mezan : patron ample (djellaba,
  gandoura, caftan, takchita, abaya, burnous) et patron ajusté avec manche
  montée (chemise, robe, chemisier, costume, gilet), plus un moteur dédié
  pantalon et jupe
- Quand une mesure n'a pas été saisie pour ce vêtement, elle est estimée
  automatiquement (proportions artisanales courantes) et signalée dans
  l'interface
- Options rapides : ampleur, valeur de couture, ourlet, capuche
- Export SVG, PDF (échelle réelle 1:1, tuilé sur plusieurs pages A4 avec
  plan d'assemblage), DXF (calques par pièce, pour CAO/découpe)

> ⚠️ Les formules de patronage sont des approximations artisanales.
> Une toile d'essai et un ajustement à l'essayage restent nécessaires
> avant la coupe définitive du tissu.

## Structure

```
public/index.html   -> l'application complète (HTML + CSS + JS, un seul fichier)
server.js           -> petit serveur Express qui sert le dossier public/
package.json
Procfile             -> pour Railway / Heroku
railway.json         -> configuration explicite pour Railway
```

Toutes les données (comptes, clients, fiches, mesures) restent stockées
localement dans le navigateur de l'atelier (`localStorage`), exactement
comme dans la version Mezan d'origine — rien n'est envoyé à un serveur.

## Lancer en local

```bash
npm install
npm start
```

Puis ouvrir http://localhost:3000

## Déployer sur GitHub + Railway

1. Créer un dépôt GitHub et y pousser ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Mezan + patron de coupe"
   git branch -M main
   git remote add origin https://github.com/<votre-compte>/<votre-repo>.git
   git push -u origin main
   ```
2. Sur [railway.app](https://railway.app) : **New Project → Deploy from GitHub repo**,
   choisir ce dépôt.
3. Railway détecte `package.json` (Nixpacks) et exécute `npm start`
   automatiquement grâce à `railway.json` / `Procfile`. Aucune variable
   d'environnement n'est requise.
4. Une fois déployé, Railway fournit une URL publique (`*.up.railway.app`),
   accessible depuis un téléphone ou un ordinateur à l'atelier.

## Comment ça marche (pour prolonger le code)

- Le catalogue des vêtements et des champs de mesures (`GARMENTS`,
  `FIELD_DEFS`) est celui de Mezan, inchangé.
- `GARMENT_PATTERN_MAP` (dans `public/index.html`) relie chaque identifiant
  de vêtement Mezan (`djellaba_h`, `caftan`, `pantalon_f`, ...) à un moteur
  de patron (`haut`, `pantalon`, `jupe`, `takchita`) et à la correspondance
  entre les champs de mesures Mezan et les paramètres du patron.
- `resolveInputs()` lit les mesures de la fiche, applique des estimations
  de repli (proportions artisanales courantes) quand un champ manque, et
  signale ces estimations à l'utilisateur.
- `genererPiecesHaut()`, `genererPantalon()`, `genererJupe()` calculent les
  polygones des pièces (en cm). `ptOffsetPolygon()` calcule la ligne de
  coupe (valeur de couture) à partir de la ligne de couture.
- `openPatron(clientId, ficheId)` ouvre le patron pour une fiche précise ;
  `patronExportSVG/PDF/DXF()` réutilisent `saveFile()` (déjà présent dans
  Mezan) pour le téléchargement.

Ajouter un nouveau type de vêtement au patron revient à ajouter une entrée
dans `GARMENT_PATTERN_MAP` avec la correspondance de champs adéquate.
