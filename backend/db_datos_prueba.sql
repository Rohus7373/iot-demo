USE db_demoiot;

INSERT IGNORE INTO dispositivos (codigo_dis, nombre_dis, tipo_dis, unidad_dis, ubicacion_dis) VALUES
('LUZ-001',  'Luz Sala Principal',        'LUZ',         NULL, 'Sala'),
('LUZ-002',  'Luz Dormitorio',            'LUZ',         NULL, 'Dormitorio'),
('TEMP-001', 'Sensor Temperatura Sala',   'TEMPERATURA', '°C', 'Sala'),
('TEMP-002', 'Sensor Temperatura Bodega', 'TEMPERATURA', '°C', 'Bodega'),
('EMG-001',  'Botón de Emergencia',       'EMERGENCIA',  NULL, 'Entrada');

INSERT IGNORE INTO estados (id_dispositivo, valor_est, conectado_est)
SELECT id_dispositivo,
       CASE tipo_dis WHEN 'LUZ' THEN 'APAGADA' WHEN 'TEMPERATURA' THEN '22' ELSE 'NORMAL' END,
       1
FROM dispositivos;
