# Biblio

Application Angular de gestion de bibliothèque (liste et ajout de livres), avec une API mock JSON (`db.json`).

## Fonctionnalités

- Afficher la liste des livres
- Ajouter un nouveau livre via un formulaire réactif
- Navigation entre les pages via le routeur Angular

## Stack technique

- **Angular** 20 (standalone components)
- **TypeScript**
- **RxJS**
- **Angular Router** (lazy loading de la feature `books`)
- **HttpClient** (`withFetch`)
- **json-server** (ou API compatible) pour servir `db.json`

## Architecture du projet

```text
biblio/
├── angular.json                 # Configuration Angular CLI / build / serve / test
├── package.json                 # Dépendances et scripts npm
├── db.json                      # Données mock (books, users, messages)
├── public/                      # Assets statiques publics
├── src/
│   ├── index.html               # Point d'entrée HTML
│   ├── main.ts                  # Bootstrap Angular (Application bootstrap)
│   ├── styles.css               # Styles globaux
│   └── app/
│       ├── app.ts               # Composant racine (App)
│       ├── app.html             # Template racine (header + router-outlet)
│       ├── app.css              # Styles du composant racine
│       ├── app.config.ts        # Configuration applicative (router, http, zone)
│       ├── app.routes.ts        # Routes racines (lazy load vers books)
│       ├── app.spec.ts          # Test unitaire du composant racine
│       ├── core/                # Code transversal (partagé)
│       │   ├── models/
│       │   │   ├── book.model.ts      # Interface Book
│       │   │   ├── category.model.ts  # Catégories (const + type)
│       │   │   └── user.model.ts      # Modèle utilisateur
│       │   ├── services/
│       │   │   ├── book-service.ts      # Accès API livres (GET/POST)
│       │   │   └── book-service.spec.ts # Test du service
│       │   └── guards/
│       │       ├── auth-guard.ts        # Guard d'authentification (squelette)
│       │       └── auth-guard.spec.ts   # Test du guard
│       ├── features/            # Fonctionnalités métier
│       │   └── books/
│       │       ├── books.routes.ts          # Routes de la feature books
│       │       ├── books-list/
│       │       │   ├── books-list.ts        # Liste des livres (Observable + AsyncPipe)
│       │       │   ├── books-list.html      # Tableau des livres
│       │       │   ├── books-list.css
│       │       │   └── books-list.spec.ts
│       │       └── new-book/
│       │           ├── new-book.ts          # Formulaire réactif de création
│       │           ├── new-book.html        # Template du formulaire
│       │           ├── new-book.css
│       │           └── new-book.spec.ts
│       └── layouts/             # Composants de mise en page
│           ├── header/          # En-tête + navigation
│           ├── content/         # Conteneur de contenu (squelette)
│           └── sidebar/         # Barre latérale (squelette)
└── tsconfig*.json               # Configuration TypeScript
```

## Détails d'architecture

### 1. Bootstrap & configuration
- `src/main.ts` démarre l'application avec `App`.
- `src/app/app.config.ts` enregistre les providers globaux :
  - gestion des erreurs navigateur
  - optimisation Zone.js (`eventCoalescing`)
  - routeur (`provideRouter(routes)`)
  - client HTTP (`provideHttpClient(withFetch())`)

### 2. Routing
- `app.routes.ts` :
  - `''` -> redirection vers `books`
  - `books` -> lazy loading de `features/books/books.routes.ts`
- `features/books/books.routes.ts` :
  - `''` -> `BooksList` (liste)
  - `ajout` -> `NewBook` (formulaire d'ajout)

### 3. Couche Core (transverse)
- **Models** : contrats de données (`Book`, `Category`, `User`).
- **Services** : `BookService` centralise les appels HTTP vers `http://localhost:3000/books`.
- **Guards** : `auth-guard` présent comme base (à compléter selon besoin d'authentification).

### 4. Couche Features (métier)
- **books-list** : récupère les livres via `BookService.findAll()` et les affiche avec `AsyncPipe`.
- **new-book** : construit un `FormGroup` (Reactive Forms) puis envoie le livre via `BookService.saveBook()`.

### 5. Couche Layouts (UI structure)
- **Header** : barre de navigation (`/books`, `/books/ajout`).
- **Content/Sidebar** : composants de structure prêts pour extension.

### 6. Données / API mock
- `db.json` contient les collections `books`, `users`, `messages`.
- Le service front consomme l'endpoint livres : `http://localhost:3000/books`.

## Prérequis

- Node.js (version LTS recommandée)
- npm
- Angular CLI (optionnel si utilisation via `npx`/scripts npm)
- `json-server` pour l'API mock

## Installation

```bash
npm install
```

## Lancement en développement

1. Démarrer l'API mock (dans un terminal) :

```bash
npx json-server --watch db.json --port 3000
```

2. Démarrer l'application Angular (dans un autre terminal) :

```bash
npm start
```

3. Ouvrir dans le navigateur :

- App : `http://localhost:4200/`
- API mock : `http://localhost:3000/books`

## Scripts disponibles

- `npm start` : lance le serveur de développement Angular
- `npm run build` : build de production
- `npm run watch` : build en mode watch (développement)
- `npm test` : exécute les tests unitaires

## Endpoints utilisés (mock API)

- `GET /books` : récupérer la liste des livres
- `POST /books` : ajouter un livre

## Améliorations possibles

- Implémenter la suppression/modification d'un livre
- Activer la validation du formulaire (validators)
- Brancher le guard d'authentification et la gestion utilisateur
- Gérer les erreurs UI (messages, états de chargement)
- Ajouter un environnement Angular pour l'URL API
