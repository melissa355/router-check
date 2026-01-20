# Application de Films avec Routage

Une application React avec React Router qui permet de naviguer entre une page d'accueil avec des cartes de films et des pages de détails pour chaque film.

## Fonctionnalités

- 🏠 Page d'accueil avec grille de cartes de films
- 🎬 Page de détails pour chaque film avec :
  - Description complète du film
  - Bande-annonce intégrée (YouTube)
  - Bouton de retour à l'accueil
- 🎨 Interface utilisateur moderne et responsive

## Installation

```bash
npm install
```

## Lancement

```bash
npm start
```

L'application s'ouvrira sur [http://localhost:3000](http://localhost:3000)

## Structure du projet

- `src/components/Home.js` - Composant de la page d'accueil
- `src/components/MovieDetail.js` - Composant de la page de détails
- `src/data/movies.js` - Données des films
- `src/App.js` - Configuration du routeur

