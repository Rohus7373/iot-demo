README · MD
DOCUMENTACIÓN DE ABORDE DEL PROYECTO DEMO IOT

I&T Investigación y Tecnología

Rohus Suazo

**Índice de entregas**
<br>
<table>
  <tr>
    <th>Entrega</th>
    <th>Qué contiene</th>
    <th>Dónde está</th>
  </tr>
  <tr>
    <td valign="top">Documentación de abordaje</td>
    <td valign="top">Este documento: repositorio, tecnologías, bibliotecas, CRUD y conclusión</td>
    <td valign="top"><code>docs/README.md</code></td>
  </tr>
  <tr>
    <td valign="top">Script MySQL</td>
    <td valign="top">Creación de las tablas <code>dispositivos</code>, <code>estados</code> , <code>eventos</code> y <code>reglas</code> </td>
    <td valign="top"><code>backend/db_demoiot.sql</code></td>
  </tr>
  <tr>
    <td valign="top">Datos de prueba</td>
    <td valign="top">Dispositivos y estados iniciales para ver el panel funcionando</td>
    <td valign="top"><code>backend/db_datos_prueba.sql</code></td>
  </tr>
  <tr>
    <td valign="top">Diagrama ER</td>
    <td valign="top">Relaciones entre las tres tablas</td>
    <td valign="top">Sección Diagrama ER</td>
  </tr>
  <tr>
    <td valign="top">API REST(CRUD)</td>
    <td valign="top">Rutas, service y conexión a MySQL</td>
    <td valign="top"><code>backend/src/routes/dispositivos.js</code> , <code>backend/src/routes/lecturas.js</code> ,  <code>backend/src/routes/panel.js</code> , <code>backend/src/services/dispositivos.js</code> y <code>backend/src/services/estados.js</code></td>
  </tr>
  <tr>
    <td valign="top">Colección Postman</td>
    <td valign="top">Pruebas de los endpoints</td>
    <td valign="top"><code>backend/postman/postman_iot.json</code></td>
  </tr>
  <tr>
    <td valign="top">Tiempo real</td>
    <td valign="top">Socket.IO, simulador de lecturas, historial y endpoint para sensores reales</td>
    <td valign="top"><code>backend/src/sockets/</code>, <code>backend/src/simulador/</code>, <code>backend/src/routes/panel.js</code>, <code>backend/src/routes/lecturas.js</code>, <code>backend/src/services/estados.js</code></td>
  </tr>
  <tr>
    <td valign="top">Panel de control</td>
    <td valign="top">Interfaz en React + Vite con tarjetas, gráfico (Chart.js) y control de luces</td>
    <td valign="top"><code>frontend/src/</code></td>
  </tr>
  <tr>
    <td valign="top">Video 1</td>
    <td valign="top">Panel de control con datos en vivo actualizándose, el control de un dispositivo desde la UI, la lectura guardada en la BD</td>
    <td valign="top"><a href="https://youtu.be/Zk6tCZwYFws">Video1(enlace)</td>
  </tr>
   <tr>
    <td valign="top">Video 2</td>
    <td valign="top">Recorre todos los módulos: desde la BD hasta la demo en vivo, explicando qué hace cada parte</td>
    <td valign="top"><a href="https://youtu.be/DGwlk52kBcU">Video2(enlace)</td>
  </tr>
  <tr>
    <td valign="top">Motor de Reglas</td>
    <td valign="top">ReglasEvaluación automática de umbrales sobre lecturas (ej. MAYOR_QUE, MENOR_QUE) para disparar alertas</td>
    <td valign="top">reglas en MySQL + lógica de evaluación en <code>backend/src/</code>
    </td>
  </tr>
</table>
<br>

**Contenido**
<br>
-Introducción
<br>
-Repositorio GIT con Colaboradores
<br>
-README
<br>
-Definición de la Demo IoT y cómo Abordarlo
<br>
-Tecnologías que se utilizaran
<br>
-Cómo se conectan entre sí
<br>
-Bibliotecas a utilizar para Entorno Simulado
<br>
-Script MySQL
<br>
-Diagrama ER
<br>
-Conexión del CRUD de dispositivos
<br>
-Qué hace cada operación del CRUD - Dispositivos
<br>
-Conexión del CRUD de estados
<br>
-Qué hace cada operación del CRUD - Estados
<br>
-Requisitos previos
<br>
-Instalación
<br>
-Variables de entorno
<br>
-Cómo levantar backend y frontend
<br>
-Problemas comunes
<br>
-Manejo de reconexión
<br>
-Motor de Reglas
<br>
-Cómo funciona el flujo
<br>
-Conclusión
<br>

**Introducción**
<br>
Demo IoT es una sección del sitio web de I&T, que todavía está en desarrollo. La idea es que los clientes puedan probar, de forma simulada e interactiva, cómo se controlan dispositivos IoT desde una interfaz web, con un panel de control integrado visualmente al resto del sitio. Este documento explica cómo vamos a trabajar el proyecto: el repositorio, el README, las tecnologías que se van a usar, entre otras cosas.
<br>

**Repositorio GIT con Colaboradores**
<br>
Para trabajar en equipo se crea un repositorio en GitHub y se agregan los colaboradores. Dentro del repositorio se entra a Settings y luego al apartado Collaborators. Más abajo, en Manage access, se aprieta Add people, se busca a la persona por su usuario o correo y se le envía la invitación. Cuando la acepta, ya puede subir cambios al repositorio.
<br>

**README**
<br>
El README es el archivo que se muestra al entrar al repositorio y es lo primero que va a leer cualquier colaborador. Lo usaremos para explicar cómo iniciar y hacer andar el proyecto Demo IoT sin que se corrompa o genere errores. Ahí va a quedar qué hace el proyecto, lo que hay que tener instalado (por ejemplo Node.js y MySQL), los pasos para instalarlo y ejecutarlo, y un registro de los cambios que agrega cada colaborador.
<br>

**Definición de la Demo IoT y cómo Abordarlo**
<br>
Demo IoT, como se dijo antes, será un entorno simulado que funcionará con un servidor con Socket.IO (más adelante se ven sus pros y contras). Los dispositivos serán simulados: el servidor generará lecturas cada cierto tiempo, por ejemplo de temperatura y humedad, y las enviará en tiempo real al panel de control. Desde el mismo panel también se podrán mandar órdenes, como encender o apagar un dispositivo. Para mostrar los datos se usará alguna de estas opciones: Tremor, Chart.js, Apache ECharts, TanStack Table o Volt React Dashboard. Como base se utilizará HTTPS para las peticiones (req, res), Node.js, React con Vite, Express, Knex y MySQL.
<br>

**Tecnologías que se utilizaran**
<br>
<table> <tr> <td valign="top" width="30%"> <a href="https://socket.io/docs/v4/tutorial/introduction"><strong>Web socket (Socket.IO)</strong></a><br><br> La utilizaremos para la comunicación en tiempo real entre el servidor y el panel de control </td> <td valign="top" width="35%"> Pros;<br> -Bidireccional: el servidor y el cliente se pueden mandar datos cuando quieran.<br> -Basado en eventos (emit y on).<br> -No cacheable, los datos llegan siempre actualizados.<br> -Información de ida y vuelta entre el panel y el servidor.<br> -Se vuelve a conectar solo si se cae la conexión. </td> <td valign="top" width="35%"> Contras;<br> -Se cierra la conexión al salir de la página y no se guarda información, por eso los datos hay que guardarlos en la base de datos.<br> -Es una librería que va sobre WebSocket, no WebSocket puro: el cliente y el servidor tienen que usar Socket.IO.<br> -Si se quiere usar más de un servidor, necesita configuración extra. </td> </tr> <tr> <td valign="top"> <a href="https://expressjs.com/en/5x/starter/installing/"><strong>Express (node.js)</strong></a><br><br> La utilizaremos para manejar las peticiones y respuestas HTTPS (req, res) y armar la API del proyecto </td> <td valign="top"> Pros;<br> -Fácil de aprender y con mucha documentación.<br> -Las rutas y los middlewares son simples de armar.<br> -Se integra fácil con Socket.IO en el mismo servidor.<br> -Tiene muchos paquetes disponibles en npm. </td> <td valign="top"> Contras;<br> -No trae una estructura definida, el orden del proyecto depende de nosotros.<br> -La validación de datos y la seguridad se configuran a mano.<br> -Node.js usa un solo hilo, así que una tarea pesada puede bloquear el servidor. </td> </tr> <tr> <td valign="top"> <strong><a href="https://react.dev/learn">React</a> <a href="https://vite.dev/guide/">(vite)</a></strong><br><br> La utilizaremos para conectarnos con las diversas bibliotecas y armar el panel de control </td> <td valign="top"> Pros;<br> -Se arma con componentes que se pueden reutilizar (tarjetas, gráficos, tablas).<br> -La pantalla se actualiza sola cuando llegan datos nuevos.<br> -Vite inicia rápido y muestra los cambios al instante.<br> -Funciona con casi todas las bibliotecas que estamos evaluando. </td> <td valign="top"> Contras;<br> -Es solo la parte visual: las rutas y las llamadas al servidor necesitan otras bibliotecas.<br> -Algunas bibliotecas pueden dar problemas con versiones nuevas de React. </td> </tr> <tr> <td valign="top"> <a href="https://knexjs.org/guide/"><strong>Knex(node.js)</strong></a><br><br> La utilizaremos para que la conexión con MySQL sea más dinámica y ordenada </td> <td valign="top"> Pros;<br> -Las consultas se escriben en JavaScript y se leen más fácil que SQL suelto.<br> -Usa parámetros, lo que ayuda a evitar la inyección SQL.<br> -Tiene migraciones y seeds para versionar y llenar la base de datos.<br> -Si se cambia de motor de base de datos, el código casi no cambia. </td> <td valign="top"> Contras;<br> -Una consulta muy compleja puede quedar más difícil de leer que en SQL directo.<br> -Hay que aprender su sintaxis además de SQL. </td> </tr> <tr> <td valign="top"> <a href="https://dev.mysql.com/doc/mysql-getting-started/en/"><strong>Mysql</strong></a><br><br> La utilizaremos para la gestión y la creación de la base de datos donde se guardarán los dispositivos y sus lecturas </td> <td valign="top"> Pros;<br> -Es muy usado, estable.<br> -Las tablas y relaciones ordenan bien los datos (dispositivos y lecturas).<br> -Permite consultar y filtrar el historial de lecturas. </td> <td valign="top"> Contras;<br> -El esquema es rígido: cambiar la estructura requiere migraciones.<br> -Si los sensores mandan datos muy seguido, la tabla crece rápido y hay que limpiarla o usar índices.<br> -Hay que instalar y configurar el servidor de base de datos. </td> </tr> </table>
<br>

**Cómo se conectan entre sí**
<br>
Los dispositivos simulados generan lecturas que el servidor (Express con Socket.IO) envía en tiempo real al panel hecho en React. Al mismo tiempo, el servidor guarda esos datos en MySQL usando Knex, para que el historial no se pierda cuando se cierra la conexión. Así el tiempo real lo maneja el socket y el almacenamiento lo maneja la base de datos.
<br>

**Bibliotecas a utilizar para Entorno Simulado**
<br>
<table> <tr> <td valign="top" width="30%"> <a href="https://www.tremor.so/docs/getting-started/installation"><strong>Tremor</strong></a> </td> <td valign="top" width="35%"> Pros;<br> -Dashboard con buena pinta en muy poco código.<br> -Tarjetas de KPI, badges de estado y gráficos vienen listos.<br> -Ideal para un panel de control rápido. </td> <td valign="top" width="35%"> Contras;<br> -Los gráficos son menos personalizables (usa Recharts por debajo).<br> -Necesita tener Tailwind configurado.<br> -Puede tener problemas de compatibilidad con versiones nuevas de React. </td> </tr> <tr> <td valign="top"> <a href="https://www.chartjs.org/docs/latest/getting-started/installation.html"><strong>Chart.js</strong></a> </td> <td valign="top"> Pros;<br> -Muy sencillo y muy documentado.<br> -Liviano. </td> <td valign="top"> Contras;<br> -Solo gráficos: no incluye tarjetas, tablas ni layout.<br> -Con datos en tiempo real y muchos puntos puede volverse más lento.<br> -Estilo más básico por defecto. </td> </tr> </table>

**Script MySQL**
<br>
Para crear el script de la base de datos se diseño tomando referencia del ejemplo propuesto por el supervisor jefe, el cual considero tres entidades(dispositivos/estados/eventos).
<br>
<br>
-Dispositivos; almacena el catálogo de dispositivos simulados, junto con su código, nombre, tipo, unidad de medida y ubicación.
<br>
-Estados; registra el estado actual de cada dispositivo y si se encuentra conectado o desconectado.
<br>
-Eventos; guarda el historial de acciones y lecturas, incluyendo el valor anterior y el nuevo, el origen del evento y la fecha y hora en que ocurrió.
<br>
<br>
Además, se recomienda más adelante alterar las tablas con los atributos TIMESTAMP por DATETIME , para evitar un mal funcionamiento, ya que TIMESTAMP tiene un rango más limitado de fechas. También tener en cuenta que id_sesion_eve es un texto que se genera en la aplicación ósea el backend creara un identificador aleatorio
<br>

```sql
CREATE DATABASE db_demoiot;
USE db_demoiot;

CREATE TABLE dispositivos (
    id_dispositivo INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    codigo_dis VARCHAR(30) NOT NULL UNIQUE,
    nombre_dis VARCHAR(100) NOT NULL,
    tipo_dis ENUM ('LUZ', 'TEMPERATURA', 'EMERGENCIA', 'HUMEDAD') NOT NULL,
    unidad_dis VARCHAR(20) DEFAULT NULL,
    ubicacion_dis VARCHAR(100) DEFAULT NULL,
    activo_dis TINYINT(1) NOT NULL DEFAULT 1,
    creado_en_dis TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE estados (
    id_estado INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    id_dispositivo INT NOT NULL UNIQUE,
    valor_est VARCHAR(50) NOT NULL,
    conectado_est TINYINT(1) NOT NULL DEFAULT 0,
    actualizado_en_est TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_dispositivo) REFERENCES dispositivos (id_dispositivo)
    ON DELETE CASCADE
);

CREATE TABLE eventos (
    id_evento BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    id_dispositivo INT NOT NULL,
    tipo_eve ENUM ('CONTROL_LUZ', 'LECTURA_TEMP', 'EMERGENCIA', 'LECTURA_HUM') NOT NULL,
    valor_previo_eve VARCHAR(50) DEFAULT NULL,
    valor_nuevo_eve VARCHAR(50) NOT NULL,
    valor_num_eve DECIMAL(6, 2) DEFAULT NULL,
    origen_eve VARCHAR(30) NOT NULL,
    id_sesion_eve VARCHAR(50) DEFAULT NULL,
    registrado_en_eve TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_dispositivo) REFERENCES dispositivos (id_dispositivo)
    ON DELETE CASCADE,
    INDEX idx_eventos_dispositivo_fecha (id_dispositivo, registrado_en_eve),
    INDEX idx_eventos_sesion (id_sesion_eve)
);

CREATE TABLE reglas (
    id_regla INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nombre_reg VARCHAR(50) NOT NULL,
    tipo_condicion_reg ENUM ('MAYOR_QUE', 'MENOR_QUE') NOT NULL,
    umbral_reg DECIMAL(6,2) NOT NULL,
    accion_reg VARCHAR(30) NOT NULL DEFAULT 'ALERTA',
    activa_reg TINYINT(1) NOT NULL DEFAULT 1
);
```
<br>

**Diagrama ER**
<br>
<img width="1650" height="561" alt="image" src="https://github.com/user-attachments/assets/8d237ea3-641f-4bcf-b3bf-9c480830c734" />
<br>

**Conexión del CRUD de dispositivos**
<br>
Para que el sistema funcione en orden, cada petición pasa por una cadena de responsables muy clara: primero entra por la puerta principal (app.js), luego el recepcionista la dirige al área indicada (routes/dispositivos.js), después el especialista prepara lo necesario (services/dispositivos.js) y finalmente busca la información en el archivo central (config/db.js y MySQL). Una vez que tiene los datos, el resultado hace exactamente el mismo camino de regreso hasta llegar a la pantalla del usuario listo y ordenado (en formato JSON).
<br>

**Qué hace cada operación del CRUD - Dispositivos**
<br>
<table> <tr> <th>Operación</th> <th>Endpoint</th> <th>Método del service</th> <th>Consulta SQL</th> <th>Respuestas</th> </tr> <tr> <td valign="top">Listar todos</td> <td valign="top"><code>GET /api/dispositivos</code></td> <td valign="top"><code>obtenerDispositivos()</code></td> <td valign="top"><code>SELECT * FROM dispositivos</code></td> <td valign="top">200 con la lista de dispositivos. 500 si hay error.</td> </tr> <tr> <td valign="top">Obtener uno</td> <td valign="top"><code>GET /api/dispositivos/:id</code></td> <td valign="top"><code>obtenerDispositivoId(id)</code></td> <td valign="top"><code>SELECT * FROM dispositivos WHERE id_dispositivo = ?</code></td> <td valign="top">200 con el dispositivo. 404 con "Dispositivo no encontrado" si no existe. 500 si hay error.</td> </tr> <tr> <td valign="top">Crear</td> <td valign="top"><code>POST /api/dispositivos</code></td> <td valign="top"><code>insertarDispositivo(datos)</code></td> <td valign="top"><code>INSERT INTO dispositivos(codigo_dis,nombre_dis,tipo_dis,unidad_dis,ubicacion_dis) VALUES (?,?,?,?,?)</code></td> <td valign="top">201 con el <code>id</code> creado y "Dispositivo creado". 500 si hay error.</td> </tr> <tr> <td valign="top">Actualizar</td> <td valign="top"><code>PUT /api/dispositivos/:id</code></td> <td valign="top"><code>actualizarDispositivo(id, datos)</code></td> <td valign="top"><code>UPDATE dispositivos SET nombre_dis = ?, activo_dis = ?, ubicacion_dis = ? WHERE id_dispositivo = ?</code></td> <td valign="top">200 con "Dispositivo actualizado". 404 con "Dispositivo no encontrado" si no se modificó ninguna fila. 500 si hay error.</td> </tr> <tr> <td valign="top">Eliminar</td> <td valign="top"><code>DELETE /api/dispositivos/:id</code></td> <td valign="top"><code>eliminarDispositivo(id)</code></td> <td valign="top"><code>DELETE FROM dispositivos WHERE id_dispositivo = ?</code></td> <td valign="top">200 con "Dispositivo eliminado". 404 con "Dispositivo no encontrado" si no se eliminó ninguna fila. 500 si hay error.</td> </tr> </table>
<br>

**Conexión del CRUD de estados**
<br>
Para que el sistema funcione en orden, cada petición pasa por una cadena de responsables muy clara: primero entra por la puerta principal (`app.js`), luego el recepcionista la dirige al área indicada (`routes/panel.js`), después el especialista prepara lo necesario (`services/estados.js`) y finalmente busca o guarda la información en el archivo central (`config/db.js` y MySQL). Una vez que tiene los datos, el resultado hace exactamente el mismo camino de regreso hasta llegar a la pantalla del usuario listo y ordenado (en formato JSON).
<br>

**Qué hace cada operación del CRUD - Estados**
<br>
<table>
  <tr>
    <th>Operación</th>
    <th>Endpoint</th>
    <th>Método del service</th>
    <th>Consulta SQL</th>
    <th>Respuestas</th>
  </tr>
  <tr>
    <td valign="top">Listar todos</td>
    <td valign="top"><code>GET /api/estados</code></td>
    <td valign="top"><code>listarEstados()</code></td>
    <td valign="top"><code>SELECT id_dispositivo, valor_est, conectado_est, actualizado_en_est FROM estados ORDER BY id_dispositivo</code></td>
    <td valign="top">200 con la lista de estados. 500 si hay error.</td>
  </tr>
  <tr>
    <td valign="top">Obtener uno</td>
    <td valign="top"><code>GET /api/estados/:id</code></td>
    <td valign="top"><code>obtenerEstadoPorId(id)</code></td>
    <td valign="top"><code>SELECT id_dispositivo, valor_est, conectado_est, actualizado_en_est FROM estados WHERE id_dispositivo = ?</code></td>
    <td valign="top">200 con el estado. 404 con "Estado no encontrado" si no existe. 500 si hay error.</td>
  </tr>
  <tr>
    <td valign="top">Crear / Guardar</td>
    <td valign="top"><code>POST /api/estados</code></td>
    <td valign="top"><code>guardarEstado(id, valor, conectado)</code></td>
    <td valign="top"><code>INSERT INTO estados (id_dispositivo, valor_est, conectado_est) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE valor_est = VALUES(valor_est), conectado_est = VALUES(conectado_est)</code></td>
    <td valign="top">201 con el <code>id_dispositivo</code> y "Estado guardado". 400 si faltan datos obligatorios. 500 si hay error.</td>
  </tr>
  <tr>
    <td valign="top">Actualizar</td>
    <td valign="top"><code>PUT /api/estados/:id</code></td>
    <td valign="top"><code>actualizarEstado(id, datos)</code></td>
    <td valign="top"><code>UPDATE estados SET valor_est = COALESCE(?, valor_est), conectado_est = COALESCE(?, conectado_est) WHERE id_dispositivo = ?</code></td>
    <td valign="top">200 con "Estado actualizado". 404 con "Estado no encontrado" si no se modificó ninguna fila. 500 si hay error.</td>
  </tr>
  <tr>
    <td valign="top">Eliminar</td>
    <td valign="top"><code>DELETE /api/estados/:id</code></td>
    <td valign="top"><code>eliminarEstado(id)</code></td>
    <td valign="top"><code>DELETE FROM estados WHERE id_dispositivo = ?</code></td>
    <td valign="top">200 con "Estado eliminado". 404 con "Estado no encontrado" si no se eliminó ninguna fila. 500 si hay error.</td>
  </tr>
</table>
<br>

**Requisitos previos**
<br>
Para poder correr el proyecto se necesita tener instalado lo siguiente:
<br>
<br>
-Git; para clonar el repositorio.
<br>
-Node.js 20.19 o superior (la versión LTS actual); para el backend y el frontend.
<br>
-MySQL 8.x; para la base de datos.
<br>
-Postman (opcional); para probar los endpoints.
<br>

**Instalación**
<br>

**1. Clonar el repositorio**
<br>

```bash
git clone https://github.com/<usuario>/<repositorio>.git
cd <repositorio>
```

<br>

**2. Crear la base de datos**
<br>
Se ejecuta el script y luego los datos de prueba. Se puede hacer desde MySQL Workbench o phpMyAdmin:
<br>

```bash
mysql -u root -p -h 127.0.0.1 -P 3307 < backend/db_demoiot.sql
mysql -u root -p -h 127.0.0.1 -P 3307 < backend/db_datos_prueba.sql
```

<br>
Contenido de <code>backend/db_datos_prueba.sql</code>:
<br>

```sql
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

INSERT IGNORE INTO reglas (nombre_reg, tipo_condicion_reg, umbral_reg, accion_reg) VALUES
('Temperatura alta','MAYOR_QUE',30,'ALERTA'),
('Temperatura baja','MENOR_QUE',18,'ALERTA'),
('Humedad alta','MAYOR_QUE',80,'ALERTA'),
('Humedad baja','MENOR_QUE',20,'ALERTA');
```

<br>

**3. Instalar el backend**
<br>

```bash
cd backend
npm install
```

<br>
Luego se crea el archivo <code>.env</code> a partir del ejemplo (ver la sección Variables de entorno):
<br>

```bash
# Windows
copy .env.example .env
# macOS / Linux
cp .env.example .env
```

<br>

**4. Instalar el frontend**
<br>

```bash
cd ../frontend
npm install
```

<br>
También se crea su <code>.env</code> con la dirección del backend (ver la sección siguiente).
<br>

**Variables de entorno**
<br>
Los archivos <code>.env</code> contienen datos propios de cada computador (contraseñas, puertos, claves), por eso no se suben a GitHub. Se sube un <code>.env.example</code> con valores de ejemplo y cada colaborador crea su <code>.env</code> a partir de él.
<br>
<br>
Hay que revisar que el <code>.gitignore</code> de <code>backend/</code> y de <code>frontend/</code> incluya estas líneas:
<br>

```
node_modules
.env
```

<br>

**Backend (backend/.env)**
<br>
<table>
  <tr>
    <th>Variable</th>
    <th>Ejemplo</th>
    <th>Descripción</th>
  </tr>
  <tr>
    <td valign="top"><code>PORT</code></td>
    <td valign="top"><code>3000</code></td>
    <td valign="top">Puerto del servidor. Es opcional: si no existe, usa 3000.</td>
  </tr>
  <tr>
    <td valign="top"><code>DB_HOST</code></td>
    <td valign="top"><code>localhost</code></td>
    <td valign="top">Dirección del servidor MySQL.</td>
  </tr>
  <tr>
    <td valign="top"><code>DB_PORT</code></td>
    <td valign="top"><code>3306</code></td>
    <td valign="top">Puerto de MySQL.</td>
  </tr>
  <tr>
    <td valign="top"><code>DB_USER</code></td>
    <td valign="top"><code>root</code></td>
    <td valign="top">Usuario de MySQL.</td>
  </tr>
  <tr>
    <td valign="top"><code>DB_PASSWORD</code></td>
    <td valign="top">(vacío)</td>
    <td valign="top">Contraseña de MySQL.</td>
  </tr>
  <tr>
    <td valign="top"><code>DB_NAME</code></td>
    <td valign="top"><code>db_demoiot</code></td>
    <td valign="top">Nombre de la base de datos.</td>
  </tr>
  <tr>
    <td valign="top"><code>USAR_SIMULADOR</code></td>
    <td valign="top"><code>true</code></td>
    <td valign="top"><code>true</code> genera lecturas de temperatura simuladas cada 5 segundos. <code>false</code> espera datos de sensores reales.</td>
  </tr>
  <tr>
    <td valign="top"><code>API_KEY_DISPOSITIVOS</code></td>
    <td valign="top"><code>cambia-esta-clave</code></td>
    <td valign="top">Clave que deben enviar los sensores reales en el header <code>x-api-key</code> al hacer <code>POST /api/lecturas</code>.</td>
  </tr>
</table>
<br>
Contenido de <code>backend/.env.example</code>:
<br>

```
PORT=3000
DB_HOST=localhost
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=db_demoiot
USAR_SIMULADOR=true
API_KEY_DISPOSITIVOS=cambia-esta-clave
```

<br>

**Frontend (frontend/.env)**
<br>
<table>
  <tr>
    <th>Variable</th>
    <th>Ejemplo</th>
    <th>Descripción</th>
  </tr>
  <tr>
    <td valign="top"><code>VITE_API_URL</code></td>
    <td valign="top"><code>http://localhost:3000</code></td>
    <td valign="top">Dirección del backend (API y Socket.IO).</td>
  </tr>
</table>
<br>
Contenido de <code>frontend/.env.example</code>:
<br>

```
VITE_API_URL=http://localhost:3000
```

<br>

**Cómo levantar backend y frontend**
<br>
Se necesitan dos terminales abiertas a la vez. Primero el backend, luego el frontend.
<br>

**Terminal 1: backend**
<br>

```bash
cd backend
npm run dev
```

<br>
Debe aparecer <code>Servidor corriendo en el puerto 3000</code>.
<br>

**Terminal 2: frontend**
<br>

```bash
cd frontend
npm run dev
```

<br>
Vite muestra la dirección, normalmente <code>http://localhost:5173</code>.
<br>

**Cómo comprobar que todo funciona**
<br>
-<code>http://localhost:3000</code> muestra el texto "API Demo IoT funcionando".
<br>
-<code>http://localhost:3000/api/panel</code> devuelve la lista de dispositivos en JSON.
<br>
-<code>http://localhost:5173</code> muestra el panel con la etiqueta verde "En vivo" y el gráfico se mueve cada 5 segundos.
<br>

**Problemas comunes**
<br>
<table>
  <tr>
    <th>Síntoma</th>
    <th>Causa probable</th>
    <th>Solución</th>
  </tr>
  <tr>
    <td valign="top">Vite dice que <code>chart.js</code> o <code>react-chartjs-2</code> no se pueden resolver.</td>
    <td valign="top">Faltan dependencias en el frontend.</td>
    <td valign="top"><code>npm install</code> dentro de <code>frontend</code>. Si siguen faltando: <code>npm install chart.js react-chartjs-2</code> y subir el <code>package.json</code> actualizado.</td>
  </tr>
  <tr>
    <td valign="top"><code>npm install</code> falla con <code>ERESOLVE</code>.</td>
    <td valign="top">Conflicto de versiones con React 19.</td>
    <td valign="top">Repetir con <code>--legacy-peer-deps</code>.</td>
  </tr>
  <tr>
    <td valign="top">El panel dice "No se pudo conectar con la API".</td>
    <td valign="top">Backend apagado o <code>VITE_API_URL</code> incorrecta.</td>
    <td valign="top">Levantar el backend. Si se cambió el <code>.env</code> del frontend, reiniciar Vite.</td>
  </tr>
  <tr>
    <td valign="top"><code>ECONNREFUSED</code> o <code>ER_ACCESS_DENIED</code> en el backend.</td>
    <td valign="top">MySQL apagado, o puerto, usuario o contraseña incorrectos.</td>
    <td valign="top">Revisar <code>DB_PORT</code>, <code>DB_USER</code> y <code>DB_PASSWORD</code> en <code>backend/.env</code>.</td>
  </tr>
  <tr>
    <td valign="top">El panel carga pero sin dispositivos.</td>
    <td valign="top">Falta ejecutar los datos de prueba.</td>
    <td valign="top">Ejecutar <code>backend/db_datos_prueba.sql</code>.</td>
  </tr>
  <tr>
    <td valign="top">El gráfico no se mueve.</td>
    <td valign="top">Simulador apagado o <code>.env</code> sin recargar.</td>
    <td valign="top">Poner <code>USAR_SIMULADOR=true</code> y reiniciar el backend (<code>node --watch</code> no recarga el <code>.env</code> solo).</td>
  </tr>
</table>
<br>

**Manejo de reconexión**
<br>
Socket.io incluye por defecto un sistema de reconexión automático, en el cual si se pierde la conexión con el servidor aumenta el tiempo de forma gradual con una leve variación para no saturar el servidor(500/1500 ms,1000/3000 ms,etc.), un ejemplo de esto sería encontrarse en el apartado del panel de control de las luces y justo se corta el wifi por unos segundos, entonces socket.io lo que hace en vez de dejar la página pegada, se da cuenta de que se perdió la conexión y empieza a tocar la puerta del servidor cada cierto tiempo y explicando anteriormente con variación de forma gradual el tiempo, hasta que vuelva el internet y se conecte solo de nuevo.
<br>
<br>
“Lo único que no hace es reconectarse solo si se desconecta de forma intencional desde el código o cuando el servidor rechaza o cierra la conexión”
<br>

**Motor de Reglas**
<br>
El motor de reglas permite que el sistema no solo muestre y guarde lecturas, sino que también evalúe automáticamente si un valor supera o baja de un límite definido para disparar una acción (por ejemplo, una ALERTA).
<br>
<table>
  <tr>
    <th>Campo</th>
    <th>Tipo</th>
    <th>Descripción</th>
  </tr>
  <tr>
    <td valign="top"><code>id_regla</code></td>
    <td valign="top"><code>INT (PK, AI)</code></td>
    <td valign="top">Identificador único de la regla.</td>
  </tr>
  <tr>
    <td valign="top"><code>nombre_reg</code></td>
    <td valign="top"><code>VARCHAR(50)</code></td>
    <td valign="top">Nombre descriptivo de la regla.</td>
  </tr>
  <tr>
    <td valign="top"><code>tipo_condicion_reg</code></td>
    <td valign="top"><code>ENUM('MAYOR_QUE', 'MENOR_QUE')</code></td>
    <td valign="top">Operador de comparación que se evalúa contra el umbral.</td>
  </tr>
  <tr>
    <td valign="top"><code>umbral_reg</code></td>
    <td valign="top"><code>DECIMAL(6,2)</code></td>
    <td valign="top">Valor numérico límite que dispara la regla.</td>
  </tr>
  <tr>
    <td valign="top"><code>accion_reg</code></td>
    <td valign="top"><code>VARCHAR(30)</code></td>
    <td valign="top">Acción a ejecutar cuando se cumple la condición (por defecto <code>ALERTA</code>).</td>
  </tr>
  <tr>
    <td valign="top"><code>activa_reg</code></td>
    <td valign="top"><code>TINYINT(1)</code></td>
    <td valign="top">Indica si la regla está habilitada (<code>1</code>) o deshabilitada (<code>0</code>).</td>
  </tr>
</table>
<br>

**Cómo funciona el flujo**
<br>
1.	Cada vez que entra una nueva lectura numérica (ya sea desde el simulador cada 5 segundos o desde un sensor real por POST /api/lecturas), el backend la guarda en estados y eventos.
2.	Luego, el motor consulta las reglas activas (activa_reg = 1) y compara el valor recibido con umbral_reg según tipo_condicion_reg (MAYOR_QUE o MENOR_QUE).
3.	Si la condición se cumple, se ejecuta la acción configurada en accion_reg (por defecto ALERTA).
<br>

**Conclusión**
<br>
Con lo visto hasta ahora, la base del proyecto queda definida: Socket.IO para la comunicación en tiempo real, Express y Node.js para el servidor, React con Vite para el panel de control, y Knex con MySQL para guardar los datos.<br>
<br>
<br>
La base de datos se diseñó a partir del ejemplo propuesto por el supervisor jefe, con tres tablas principales —dispositivos (catálogo con código, nombre, tipo incluyendo LUZ, TEMPERATURA, EMERGENCIA y HUMEDAD, unidad y ubicación), estados (valor actual de cada dispositivo y si está conectado o desconectado) y eventos (historial de lecturas y acciones como CONTROL_LUZ, LECTURA_TEMP, EMERGENCIA y LECTURA_HUM, con valor anterior y nuevo, origen y fecha)— y se amplió con la tabla reglas para soportar un motor de reglas basado en umbrales (MAYOR_QUE / MENOR_QUE) y acciones (ALERTA). Para saber qué visitante realizó cada acción, la tabla de eventos incluye el campo id_sesion_eve, un texto que el backend genera como identificador aleatorio para cada visitante. Así no se necesita un sistema de login ni una tabla adicional de sesiones, lo que mantiene el diseño simple y adecuado para una demostración. Además, las relaciones usan ON DELETE CASCADE, de modo que al eliminar un dispositivo también se limpian sus estados y eventos asociados.
<br>
<br>
Se utilizarán las siguientes bibliotecas para el entorno simulado: Chart.js, porque es sencilla, está muy documentada y alcanza para mostrar los datos en vivo; TanStack Table se puede sumar para la lista de dispositivos. También se han creado los endpoints y se ha definido para qué se utiliza cada método/ruta (tanto para dispositivos como para estados, panel y lecturas), junto con la colección de Postman para probarlos. Asimismo, quedó implementado el funcionamiento en tiempo real con Socket.IO, el simulador de lecturas, el soporte para sensores reales mediante variables de entorno (.env y .env.example), el panel de control en React + Vite con tarjetas y control de luces, y la guía de instalación, ejecución y solución de problemas comunes para facilitar la puesta en marcha del proyecto. 
<br>
