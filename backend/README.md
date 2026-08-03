# VNR ERP — Module Gestion des Clients (Backend)

API REST développée avec **Spring Boot 4.1.0** / **Java 21** pour la gestion des clients de l'ERP VNR.

## Stack technique

| Composant | Technologie |
|---|---|
| Langage | Java 21 |
| Framework | Spring Boot 4.1.0 |
| Sécurité | Spring Security 7 + JWT (jjwt 0.12.6) |
| Base de données | PostgreSQL 16 |
| Migrations | Flyway |
| Documentation API | springdoc-openapi 3.0.1 (Swagger UI) |
| Build | Maven |

## Fonctionnalités

- Authentification JWT (`POST /api/auth/login`)
- CRUD complet des clients
- Recherche par nom ou téléphone (`GET /api/clients?recherche=...`)
- Pagination et tri (`?page=0&size=10&sort=nom,asc`)
- Validation des données (nom obligatoire, téléphone obligatoire et unique, email valide si fourni)
- Documentation Swagger/OpenAPI interactive

## Prérequis

- JDK 21+
- Maven 3.9+
- PostgreSQL 16 (ou Docker)

## Démarrage rapide avec Docker (recommandé)

```bash
cd backend
docker-compose up --build
```

L'API sera disponible sur `http://localhost:8080`.

## Démarrage manuel (sans Docker)

1. Créer la base de données PostgreSQL :

```sql
CREATE DATABASE vnr_clients;
CREATE USER vnr_user WITH PASSWORD 'vnr_password';
GRANT ALL PRIVILEGES ON DATABASE vnr_clients TO vnr_user;
```

2. (Optionnel) définir des variables d'environnement si vous ne gardez pas les valeurs par défaut :

```bash
export DB_URL=jdbc:postgresql://localhost:5432/vnr_clients
export DB_USERNAME=vnr_user
export DB_PASSWORD=vnr_password
export JWT_SECRET=cGxlYXNlLWNoYW5nZS10aGlzLXNlY3JldC1rZXktaW4tcHJvZHVjdGlvbi1taW4tMjU2LWJpdHM=
```

3. Lancer l'application :

```bash
mvn spring-boot:run
```

Flyway exécute automatiquement les migrations (`src/main/resources/db/migration`) au démarrage :
création des tables `clients` / `utilisateurs`, et un compte admin de démonstration.

## Compte de test

| Username | Password |
|---|---|
| `admin` | `Admin@123` |

## Documentation Swagger

Une fois l'application démarrée :

- Swagger UI : http://localhost:8080/swagger-ui.html
- OpenAPI JSON : http://localhost:8080/v3/api-docs

### Tester l'API dans Swagger

1. `POST /api/auth/login` avec `{"username": "admin", "password": "Admin@123"}`
2. Copier le `token` retourné
3. Cliquer sur **Authorize** en haut de Swagger UI, coller le token (le préfixe `Bearer ` est ajouté automatiquement)
4. Tester les endpoints `/api/clients/**`

## Endpoints principaux

| Méthode | URL | Description | Auth requise |
|---|---|---|---|
| POST | `/api/auth/login` | Connexion, retourne un JWT | Non |
| GET | `/api/clients` | Liste/recherche paginée | Oui |
| GET | `/api/clients/{id}` | Détail d'un client | Oui |
| POST | `/api/clients` | Créer un client | Oui |
| PUT | `/api/clients/{id}` | Modifier un client | Oui |
| DELETE | `/api/clients/{id}` | Supprimer un client | Oui |

## Structure du projet

```
src/main/java/com/vnr/gestionclients/
├── config/          # Sécurité, OpenAPI
├── controller/       # Contrôleurs REST
├── dto/               # Requêtes / réponses
├── entity/            # Entités JPA
├── exception/         # Gestion centralisée des erreurs
├── repository/        # Repositories Spring Data
├── security/          # JWT (filtre, service, UserDetails)
└── service/           # Logique métier
```

## Lancer les tests

```bash
mvn test
```
