-- Compte admin par défaut pour les tests (username: admin / password: Admin@123)
-- Hash BCrypt généré pour "Admin@123" (à changer en production)
INSERT INTO utilisateurs (username, password, role, enabled)
VALUES (
    'admin',
    '$2b$10$Xz9dzoCvia1uc2vmFvTfkO/2LddV39YIAve3m7D2nNOWb/HR22Ow.',
    'ADMIN',
    TRUE
);

-- Quelques clients de démonstration
INSERT INTO clients (nom, telephone, email, adresse) VALUES
    ('Amadou Ndiaye', '+221771234567', 'amadou.ndiaye@example.com', 'Thiès, Sénégal'),
    ('Fatou Diop', '+221768887766', 'fatou.diop@example.com', 'Dakar, Sénégal'),
    ('Moussa Sow', '+221765554433', NULL, 'Saint-Louis, Sénégal');
