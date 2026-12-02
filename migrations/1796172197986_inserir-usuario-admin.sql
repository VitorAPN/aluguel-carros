-- Up Migration
INSERT INTO users (email, senha) VALUES (
    'admin@teste.com', '123'
)
-- Down Migration
DELETE FROM users WHERE email LIKE 'admin@teste.com'