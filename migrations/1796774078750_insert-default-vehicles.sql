-- Up Migration
INSERT INTO vehicles 
(quilometragem, cor, placa, modelo, ano)
VALUES (120000, 'prata', 'ABC1234', 'GOL G5', 2012)
-- Down Migration
DELETE FROM vehicles WHERE placa ILIKE 'ABC1234' 