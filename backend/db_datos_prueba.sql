USE db_demoiot;

INSERT IGNORE INTO dispositivos (codigo_dis, nombre_dis, tipo_dis, unidad_dis, ubicacion_dis) VALUES
('LUZ-001','Luz Sala Principal','LUZ',NULL,'Sala'),
('LUZ-002','Luz Dormitorio','LUZ',NULL,'Dormitorio'),
('TEMP-001','Sensor Temperatura Sala','TEMPERATURA','°C','Sala'),
('TEMP-002','Sensor Temperatura Bodega','TEMPERATURA','°C','Bodega'),
('EMG-001','Botón de Emergencia','EMERGENCIA',NULL,'Entrada'),
('HUM-001','Sensor Humedad Sala','HUMEDAD','%','Sala'),
('HUM-002','Sensor Humedad Bodega','HUMEDAD','%','Bodega');

INSERT IGNORE INTO estados (id_dispositivo, valor_est, conectado_est)
SELECT id_dispositivo,
       CASE tipo_dis
            WHEN 'LUZ' THEN 'APAGADA'
            WHEN 'TEMPERATURA' THEN '22'
            WHEN 'HUMEDAD' THEN '50'
            ELSE 'NORMAL'
       END,
       1
FROM dispositivos;

INSERT IGNORE INTO reglas (nombre_reg, tipo_dis_reg, tipo_condicion_reg, umbral_reg, accion_reg) VALUES
('Temperatura alta', 'TEMPERATURA', 'MAYOR_QUE', 30, 'ALERTA'),
('Temperatura baja', 'TEMPERATURA', 'MENOR_QUE', 18, 'ALERTA'),
('Humedad alta',     'HUMEDAD',     'MAYOR_QUE', 80, 'ALERTA'),
('Humedad baja',     'HUMEDAD',     'MENOR_QUE', 20, 'ALERTA');
