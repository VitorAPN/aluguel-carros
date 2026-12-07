-- Up Migration
UPDATE users
SET perfil = 'admin' 
WHERE email LIKE 'admin@teste.com'
-- Down Migration
UPDATE users
SET perfil = 'usuario' 
WHERE email LIKE 'admin@teste.com'