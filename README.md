# Mini-boutique React

Une mini-boutique en ligne développée avec React et TypeScript. Elle permet d'afficher des produits, de rechercher, de filtrer par catégorie et de gérer un panier.

## Installation

```bash
npm install
```

## Lancement du projet

```bash
npm run dev
```

## Comparaison entre les deux ateliers

### 1. Les appels à afficherPanier() et afficherCatalogue()

Dans l'atelier 1, j'appelais `afficherCatalogue()` 3 fois et `afficherPanier()` 3 fois, soit 6 appels au total.

Dans l'atelier 2, je n'écris plus ces appels : React met automatiquement l'affichage à jour lorsque l'état change.
### 2. Les fichiers identiques

Les fichiers `types.ts`, `catalogue.ts`, `outils.ts` et `panier.ts` sont identiques dans les deux ateliers.

Ils sont identiques parce qu'ils contiennent les types, les produits et les fonctions de calcul qui ne dépendent pas de la manière dont la page est affichée.

### 3. Mon expérience avec React

**Avantage :** React met automatiquement à jour l'affichage lorsque les données changent.

**Difficulté :** comprendre les composants, les props et la gestion des états au début.