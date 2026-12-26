# Mini-boutique React

## Description

Mini-boutique est une application web développée avec React et TypeScript.
Elle permet d'afficher un catalogue de produits, de rechercher des articles,
de filtrer les produits par catégorie et de gérer un panier.

## Technologies utilisées

- React
- TypeScript
- Vite
- HTML
- CSS

## Installation

Installer les dépendances :

npm install

## Lancement du projet

npm run dev

## Vérification des érreures

npm run build

## Comparaison entre l'atelier 1 et l'atelier 2

### 1. Combien de fois écriviez-vous afficherPanier() ou afficherCatalogue() dans l'atelier 1 et dans l'atelier 2 ?

Dans l'atelier 1, afficherPanier() était appelé 3 fois et afficherCatalogue() une fois.

Dans l'atelier 2, ces fonctions ne sont plus nécessaires (0 appel)

### 2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?

Les fichiers types.ts, catalogue.ts, outils.ts et panier.ts sont repris sans modification.

Ils contiennent les types, les données et les fonctions de calcul, qui ne dépendent pas de React.

### 3. Citez un avantage de React que vous avez ressenti, et une difficulté.

Avantage : React permet de séparer l'application en composants réutilisables et facilite la mise à jour de l'affichage.

Difficulté : comprendre les états, les props et la communication entre les composants.