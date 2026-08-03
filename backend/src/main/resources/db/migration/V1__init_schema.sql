-- Extension nécessaire pour gen_random_uuid() sur certaines images PostgreSQL
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE utilisateurs (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username    VARCHAR(60)  NOT NULL,
    password    VARCHAR(255) NOT NULL,
    role        VARCHAR(20)  NOT NULL,
    enabled     BOOLEAN      NOT NULL DEFAULT TRUE,
    CONSTRAINT uk_utilisateurs_username UNIQUE (username)
);

CREATE TABLE clients (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nom                VARCHAR(120) NOT NULL,
    telephone          VARCHAR(30)  NOT NULL,
    email              VARCHAR(150),
    adresse            VARCHAR(255),
    date_creation      TIMESTAMP    NOT NULL DEFAULT now(),
    date_modification  TIMESTAMP,
    CONSTRAINT uk_clients_telephone UNIQUE (telephone)
);

CREATE INDEX idx_clients_nom ON clients (LOWER(nom));
CREATE INDEX idx_clients_telephone ON clients (telephone);
