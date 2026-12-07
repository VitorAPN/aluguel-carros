-- Up Migration
ALTER TABLE users 
ADD COLUMN perfil VARCHAR(30) NOT NULL DEFAULT('usuario');
-- Down Migration
ALTER TABLE users
DROP COLUMN perfil