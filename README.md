# VNR ERP — Module Gestion des Clients

Test technique : module full-stack **Angular + Spring Boot** de gestion des clients pour l'ERP VNR.

## Structure

```
vnr-gestion-clients-complet/
├── backend/    # API REST Spring Boot 4.1 (JWT, PostgreSQL, Swagger)
└── frontend/   # Application Angular 21 (consomme l'API)
```

## Démarrage rapide

### 1. Backend

```bash
cd backend
docker-compose up --build
```

→ API sur `http://localhost:8080`, Swagger sur `http://localhost:8080/swagger-ui.html`

(Détails et méthode sans Docker : voir `backend/README.md`)

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

→ Application sur `http://localhost:4200`

### Connexion

| Username | Password |
|---|---|
| `admin` | `Admin@123` |

## Documentation détaillée

- [`backend/README.md`](./backend/README.md) — API, endpoints, migrations, sécurité
- [`frontend/README.md`](./frontend/README.md) — architecture Angular, fonctionnalités
