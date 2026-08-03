# VNR ERP — Module Gestion des Clients (Frontend)

Application **Angular 21** (standalone components, signals) qui consomme l'API REST du backend
Spring Boot pour la gestion des clients.

## Stack technique

| Composant | Technologie |
|---|---|
| Framework | Angular 21 (standalone, signals) |
| Formulaires | Reactive Forms |
| HTTP | HttpClient + intercepteur JWT fonctionnel |
| Style | CSS custom (design tokens), pas de dépendance UI externe |
| Routing | Lazy loading par page + guard d'authentification |

> **Note** : le générateur (`ng new`) a utilisé Angular 21.2 (dernière version compatible avec la
> version de Node disponible dans mon environnement de génération). Si ta machine a Node >= 22.22.3,
> tu peux passer à Angular 22 avec `ng update @angular/core@22 @angular/cli@22`.

## Fonctionnalités

- **Connexion** (`/login`) : formulaire username/password, appelle `POST /api/auth/login`, stocke le
  JWT en `sessionStorage`
- **Intercepteur JWT** : ajoute automatiquement le header `Authorization: Bearer <token>` sur chaque
  requête, et déconnecte l'utilisateur en cas de `401`
- **Guard** : redirige vers `/login` si l'utilisateur n'est pas authentifié
- **Liste des clients** (`/clients`) : tableau paginé, recherche par nom ou téléphone (debounce 350ms),
  suppression avec confirmation
- **Formulaire client** (`/clients/nouveau`, `/clients/:id/modifier`) : création et modification,
  avec validation côté client ET affichage des erreurs renvoyées par le backend (400 validation,
  409 téléphone dupliqué)

## Prérequis

- Node.js 20+ (idéalement 22+)
- Le backend Spring Boot doit tourner sur `http://localhost:8080` (voir `../backend/README.md`)

## Démarrage

```bash
cd frontend
npm install
npm start
```

L'application est disponible sur `http://localhost:4200`.

Connecte-toi avec le compte de démonstration du backend :

| Username | Password |
|---|---|
| `admin` | `Admin@123` |

## Configuration de l'URL de l'API

L'URL de l'API est définie dans :
- `src/environments/environment.ts` (développement)
- `src/environments/environment.production.ts` (production)

Par défaut : `http://localhost:8080/api`. Modifie ces fichiers si ton backend tourne ailleurs.

## Build de production

```bash
npm run build
```

Les fichiers statiques sont générés dans `dist/vnr-frontend/`.

## Structure du projet

```
src/app/
├── core/
│   ├── models/          # Interfaces TypeScript (Client, Auth, PageResponse...)
│   ├── services/         # AuthService, ClientService
│   ├── interceptors/      # Intercepteur JWT
│   └── guards/            # authGuard
├── layout/
│   └── shell/             # Barre supérieure + zone de contenu (après connexion)
└── pages/
    ├── login/              # Page de connexion
    ├── clients-list/       # Liste, recherche, pagination, suppression
    └── client-form/        # Création / édition (composant partagé)
```
