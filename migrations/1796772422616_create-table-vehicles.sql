-- Up Migration
CREATE TABLE vehicles(
    id SERIAL PRIMARY KEY,
    quilometragem FLOAT DEFAULT 0,
    cor VARCHAR(30) NOT NULL,
    placa VARCHAR(10) NOT NULL UNIQUE,
    modelo VARCHAR(60) NOT NULL,
    ano INT NOT NULL
)
-- Down Migration
DROP TABLE vehicles