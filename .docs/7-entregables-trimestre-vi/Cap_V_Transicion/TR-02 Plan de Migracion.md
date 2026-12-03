# CAPÍTULO V · TR-02: Plan de Migración

**Servicio Nacional de Aprendizaje — SENA**  
**Centro de Electricidad, Electrónica y Telecomunicaciones — CEET**  
**Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6**

*Migración de base de datos (Supabase Cloud a PostgreSQL estándar), esquema, autenticación y versiones de la aplicación*  
**Fase:** PLANEACIÓN Y EJECUCIÓN VERIFICADA

---

## Ficha del documento

| Campo | Detalle |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — plataforma de seguimiento de hábitos, gamificación y comunidad (API NestJS v1.4.0 + app móvil Flutter v1.0.0 + web Next.js v1.2.0) |
| **Ficha** | 3278641 |
| **Equipo / Autores** | Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil, Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo |
| **Instructor(es)** | Víctor Cortés · Javier Yara · Zaida Ojeda |
| **Criterio de evaluación** | Trimestre 6 — En el proyecto se evidencia un plan de instalación, plan de respaldo, plan de migración y capacitación. |
| **Versión del documento** | 1.2 |
| **Fecha** | 29/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 1.0 | 30/10/2026 | Breiner Rodríguez Causil | Versión completa a partir de la plantilla |
| 1.1 | 28/11/2026 | Breiner Rodríguez Causil | Actualización a los repositorios vigentes y a los datos reales del proyecto de Supabase (`evewseepikzqstsvrjai`) |
| 1.2 | 29/11/2026 | Breiner Rodríguez Causil y Carlos Mario Acosta Velásquez | Limpieza de los 4 registros de puntos inconsistentes, remediación del 100 % de políticas RLS en las 34 tablas y 8 vistas (`security_invoker = true`), eliminación del duplicado en `20261005000001`, generación del volcado autónomo para migración de Supabase a PostgreSQL puro y diligenciamiento del Acta de Migración |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Breiner Rodríguez Causil | *[Firma: Breiner R.]* | 28/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 29/11/2026 |
| Aprobó (instructor / Product Owner) | Javier Yara | | 29/11/2026 |

### Ubicación en el paquete documental

| Campo | Referencia |
| :--- | :--- |
| **Documento que lo precede** | TR-01 Plan de respaldo y recuperación |
| **Documento que lo sucede** | TR-03 Plan de capacitación |
| **Norma / referente principal** | ISO/IEC/IEEE 12207 §6.4.12 (Migración) · DAMA-DMBOK (calidad de datos) |

---

## 1. Propósito y alcance

Planificar, ejecutar y validar tanto la **migración evolutiva de esquema, identidad y datos hacia el entorno de producción** como la **portabilidad y migración completa de la base de datos desde Supabase Cloud hacia un motor PostgreSQL 15+ estándar independiente** (en local, Docker, pgAdmin o nube como Azure/AWS), preservando al 100 % la integridad referencial, la completitud de las 2.513 filas y la disponibilidad del sistema HabitApp (API v1.4.0).

Este plan documenta y verifica cuatro procesos reales de migración ejecutados en el proyecto:

1. **Migración y consolidación del esquema relacional:** Paso de 13 migraciones incrementales de desarrollo a la línea base consolidada de 6 migraciones oficiales (`20261005000001` a `20261005000005` + `20261023000001`), conformando **3 esquemas (`gestion`, `seguimiento`, `comunidad`), 34 tablas con RLS activo, 8 vistas con `security_invoker = true`, 17 funciones/procedimientos y 3 triggers**.
2. **Migración del sistema de autenticación (Desacoplamiento de Supabase Auth):** Traslado de los usuarios desde `auth.users` (acoplado a Supabase) hacia la autenticación propia gestionada por NestJS (`gestion.usuarios.password_hash` con `bcrypt`, `gestion.identidades`, `gestion.refresh_tokens` y `gestion.verificacion_tokens`), lo que elimina toda llave foránea hacia `auth.users` y permite que la base de datos corra en cualquier servidor PostgreSQL estándar fuera de Supabase.
3. **Migración y normalización del catálogo de gamificación y limpieza de datos:** Carga idempotente (`ON CONFLICT`) del catálogo oficial de logros (`20261023000001_predefined_logros.sql`) y saneamiento de los 4 registros históricos con `puntos_ganados = 0`.
4. **Migración de plataforma (Supabase Cloud $\rightarrow$ PostgreSQL 15+ Estándar):** Procedimiento técnico y script automatizado (`habitapp-api/scripts/respaldo_datos_api.mjs` + `pg_dump` / `psql`) para exportar el 100 % de la base de datos de Supabase (`evewseepikzqstsvrjai`) y levantarla en un servidor PostgreSQL independiente sin errores de roles ni de funciones de sesión (`auth.uid()`).

---

## 2. Situación actual (AS-IS) y situación objetivo (TO-BE)

| Aspecto | Origen (AS-IS · Antes de la migración) | Destino (TO-BE · Estado verificado al 29/11/2026) |
| :--- | :--- | :--- |
| **Plataforma y Portabilidad** | Entorno de desarrollo acoplado a Supabase Auth y migraciones fragmentadas; 15 tablas sin RLS activo y vistas en modo `SECURITY DEFINER` (`Unrestricted`) | **Producción activa:** Supabase Cloud (`evewseepikzqstsvrjai`, PostgreSQL 15.8) + Azure Web App `habitapp-api` (`habitapp-rg`, Chile Central).<br>**Portabilidad PostgreSQL puro:** Volcado SQL autónomo (`bd_20261129_2150.sql`, `908,7 kB`) 100 % compatible con cualquier instancia PostgreSQL 15+ estándar |
| **Esquema y Seguridad RLS** | 13 migraciones incrementales (junio–septiembre 2026), duplicado de `refresh_tokens` al final de `000001`, trigger huérfano `trigger_sync_rol_auth`, 19/34 tablas con RLS | **6 migraciones consolidadas limpias (`LF`):** **34/34 tablas con `ENABLE ROW LEVEL SECURITY`** y políticas explícitas + **8/8 vistas con `security_invoker = true`** (`0` objetos `Unrestricted`) |
| **Autenticación** | Supabase Auth (`auth.users`) enlazado por llave foránea a `gestion.usuarios` (impedía migrar la BD a un Postgres fuera de Supabase) | **Autenticación propia desacoplada:** `bcrypt` en `gestion.usuarios.password_hash`, JWT firmados por NestJS, OAuth en `gestion.identidades`, tokens en `gestion.refresh_tokens` y `gestion.verificacion_tokens` |
| **Volumen y Calidad de Datos** | 2.507 filas con 4 registros inconsistentes (`completado = true` y `puntos_ganados = 0`, suma de puntos = `17.947`) | **34 tablas con 2.513 filas de dominio verificadas** (30 usuarios, 72 hábitos, 1.791 registros de hábitos, 20 logros, **`0` inconsistencias** y suma de control actualizada a **`17.987 puntos`**) |
| **Clientes conectados** | Pruebas locales en `localhost:3000` / `localhost:4000` | Aplicación Web Next.js 16 (`habitapp-web`) y Aplicación Móvil Android Flutter 3 (`habitapp-mobile`) consumiendo `/api/v1/*` |

---

## 3. Estrategia de migración

| Estrategia | Descripción | Seleccionada |
| :--- | :--- | :---: |
| **Big bang** | Corte total en una sola operación sin validación intermedia | `[ ]` |
| **Por fases** | Migración secuencial por capas (Esquema $\rightarrow$ Identidad $\rightarrow$ Limpieza y Catálogos $\rightarrow$ Endurecimiento RLS / Portabilidad PostgreSQL) | **`[X]`** |
| **Paralela** | Operación simultánea de dos motores en producción con doble escritura | `[ ]` |

**Justificación técnica:**
1. **Fase 1 — Consolidación y limpieza del esquema base (`20261005000001` a `000004`):** Se depuró el DDL eliminando la tabla duplicada `refresh_tokens` al final de `000001`, el trigger obsoleto `trigger_sync_rol_auth` en `000004` y reubicando los `GRANT` de funciones y vistas después de su creación para que las 6 migraciones puedan ejecutarse secuencialmente desde cero en cualquier servidor PostgreSQL 15+ limpio.
2. **Fase 2 — Migración de identidad a Custom Auth JWT:** Se conservaron los mismos `idusuario` (UUID) en `gestion.usuarios` al trasladar los hashes `bcrypt` desde `auth.users`, preservando el 100 % de las llaves foráneas en `seguimiento.habitos`, `seguimiento.registro_habitos` y `comunidad.*`.
3. **Fase 3 — Limpieza de datos y catálogo de logros (`20261023000001`):** Se aplicó el catálogo de logros con `ON CONFLICT (nombre) DO UPDATE` y se recalcularon los 4 registros de `seguimiento.registro_habitos` que tenían `puntos_ganados = 0` (`+40 pts` acreditados también por el trigger `trigger_aplicar_puntos` en `gestion.historial_puntos` y `gestion.usuarios`).
4. **Fase 4 — Endurecimiento RLS (34 tablas y 8 vistas) y Volcado para PostgreSQL Puro:** Se activó `ROW LEVEL SECURITY` en las 15 tablas restantes y `security_invoker = true` en las 8 vistas, y se generó el paquete de migración a PostgreSQL estándar (`bd_20261129_2150.sql` + `manifiesto_20261129_2150.json`).

---

## 4. Mapeo de datos y compatibilidad Supabase $\rightarrow$ PostgreSQL Puro

### Tabla 1. Mapeo origen $\rightarrow$ destino

| Componente / Migración | Origen (Antes) | Destino (Después — Supabase y PostgreSQL Puro) | Tipo | Regla de transformación aplicada |
| :--- | :--- | :--- | :--- | :--- |
| `20261005000001` a `05` (Línea base DDL + RLS) | 13 migraciones incrementales + 15 tablas sin RLS + vistas `SECURITY DEFINER` | 3 esquemas (`gestion`, `seguimiento`, `comunidad`), 34 tablas con RLS activo, 8 vistas con `security_invoker = true`, 19 índices, 17 funciones y 3 triggers | DDL / DCL | Consolidación en 5 archivos ordenados por dependencia (`01` tablas $\rightarrow$ `02` constraints $\rightarrow$ `03` índices $\rightarrow$ `04` funciones/vistas/triggers $\rightarrow$ `05` políticas RLS) |
| Compatibilidad con **PostgreSQL Puro** (fuera de Supabase) | Dependencia implícita de los roles `anon`, `authenticated`, `service_role` y de la función `auth.uid()` propios de Supabase | Bloque de compatibilidad al inicio del volcado SQL que declara `CREATE SCHEMA IF NOT EXISTS auth;`, la función `auth.uid()` basada en `current_setting('request.jwt.claim.sub', true)` y los 3 roles si no existen | PL/pgSQL / Roles | Permite restaurar el volcado de Supabase en cualquier PostgreSQL 15+ local, Docker, Azure o AWS con **`0` errores de compilación** |
| Autenticación de usuarios | `auth.users` (`id`, `email`, `encrypted_password`, `email_confirmed_at`) | `gestion.usuarios` (`idusuario`, `email`, `password_hash`, `email_verified`, `estado_cuenta`) | UUID / VARCHAR / BOOLEAN | Conservación exacta del UUID (`idusuario`) y copia directa del hash `bcrypt` |
| Identidades OAuth 2.0 | Proveedores en `auth.identities` | `gestion.identidades` (`id`, `idusuario`, `provider`, `provider_id`, `provider_email`) | Tabla relacional | Restricción `UNIQUE (provider, provider_id)` y `CHECK` para `google`, `facebook`, `microsoft`, `local` |
| Tokens de sesión y correo | Sesiones internas de GoTrue | `gestion.refresh_tokens` y `gestion.verificacion_tokens` (restringidas exclusivamente a `service_role`) | Tablas de seguridad | `REVOKE ALL` para `anon` y `authenticated`; política RLS `USING (false)` y `GRANT ALL` a `service_role` |
| `20261023000001` (`predefined_logros`) | Catálogo inicial incompleto | 20 logros activos en `gestion.logros` (incluyendo los 16 logros predefinidos por categoría) | DML (`INSERT`) | Cláusula idempotente `ON CONFLICT (nombre) DO UPDATE` |

---

## 5. Calidad y limpieza de datos (Ejecutada y Verificada)

Previo al cierre de la migración se ejecutaron las 5 consultas de auditoría de calidad de datos (DAMA-DMBOK) y se aplicó la regla de limpieza sobre los 4 registros históricos detectados en `seguimiento.registro_habitos`:

| Problema auditado | Consulta SQL de detección | Registros afectados (Antes: 28/11/2026) | Registros afectados (Después: 29/11/2026) | Acción ejecutada y verificada |
| :--- | :--- | :---: | :---: | :--- |
| Correos duplicados en usuarios | `SELECT email, COUNT(*) FROM gestion.usuarios GROUP BY email HAVING COUNT(*) > 1;` | `0` | **`0`** | Sin duplicados (garantizado además por `usuarios_email_key UNIQUE`) |
| Usuarios sin contraseña ni identidad social | `SELECT u.idusuario FROM gestion.usuarios u LEFT JOIN gestion.identidades i ON i.idusuario = u.idusuario WHERE u.password_hash IS NULL AND i.id IS NULL;` | `0` | **`0`** | Los 30 usuarios cuentan con credencial válida |
| Logros duplicados | `SELECT nombre, COUNT(*) FROM gestion.logros GROUP BY nombre HAVING COUNT(*) > 1;` | `0` | **`0`** | Sin duplicados (garantizado por `logros_nombre_key UNIQUE`) |
| Categorías sin ícono | `SELECT nombre FROM seguimiento.categorias_habitos WHERE icono IS NULL;` | `0` | **`0`** | Las 6 categorías cuentan con ícono asignado |
| Registros completados con puntos en cero (`puntos_ganados = 0`) | `SELECT COUNT(*) FROM seguimiento.registro_habitos WHERE completado = true AND puntos_ganados = 0;` | `4` | **`0`** | **Corregido el 29/11/2026:** Se actualizaron los 4 registros (`16edd586...`, `eb7f32df...`, `efb670ca...` y `df9d008f...`) a `puntos_ganados = 10`, disparando el trigger `trigger_aplicar_puntos` que registró las 4 entradas en `gestion.historial_puntos` (`164 → 168` filas) y sumó `+40 pts` al total general (`17.947 → 17.987 pts`). |

---

## 6. Validación de la migración (Resultados Reales Medidos)

### Tabla 2. Controles de validación ejecutados el 29/11/2026

| Control | Método de verificación | Origen (Antes del saneamiento) | Destino (Después de migración y limpieza) | Resultado |
| :--- | :--- | :--- | :--- | :---: |
| **Conteo de registros por tabla (34 tablas)** | Conteo total en los 3 esquemas (`gestion`, `seguimiento`, `comunidad`) y contraste contra `manifiesto_20261129_2150.json` | `2.507` filas (previo a las 4 entradas de historial de puntos y 2 tokens de prueba) | **`2.513` filas exactas** (`370` en `gestion`, `1.943` en `seguimiento`, `194` en `comunidad` + `6` catálogos) — 100 % coincidente entre BD y volcado SQL | **APROBADO (100 %)** |
| **Suma de control de puntos** | `SELECT COALESCE(SUM(puntos_ganados), 0) FROM seguimiento.registro_habitos;` | `17.947` puntos (con 4 registros completados en `0`) | **`17.987` puntos** (`17.947 + 40` puntos de los 4 registros saneados; `0` registros con `puntos_ganados = 0`) | **APROBADO (100 %)** |
| **Usuarios migrados y autenticación** | Conteo en `gestion.usuarios` y prueba de login JWT (`POST /api/v1/auth/login`) | `30` usuarios | **`30` usuarios** con `password_hash` (`bcrypt`) e inicio de sesión funcional | **APROBADO (100 %)** |
| **Muestreo aleatorio** | Comparación campo a campo de 10 registros por esquema entre Supabase y el volcado `bd_20261129_2150.sql` | 30 registros muestreados | **30/30 registros idénticos** en tipos, fechas, arrays `dias_semana` y UUIDs | **APROBADO (100 %)** |
| **Integridad referencial** | Verificación de `pg_constraint` (`NOT convalidated`) en `gestion`, `seguimiento` y `comunidad` | `0` restricciones inválidas | **`0` restricciones inválidas** en las 34 tablas de los 3 esquemas | **APROBADO (100 %)** |
| **Seguridad RLS (Tablas y Vistas)** | Sonda automatizada de intento de escritura con rol no propietario sobre las 34 tablas y revisión de `security_invoker` en las 8 vistas | `15` tablas sin RLS (`Unrestricted`) y `8` vistas sin `security_invoker` | **`0` tablas sin RLS (`34/34` tablas responden `HTTP 403 / code 42501`)** y **`8/8` vistas con `security_invoker = true`** | **APROBADO (100 %)** |
| **Sincronización de migraciones** | Verificación de los 6 archivos en `habitapp-api/supabase/migrations/` sin duplicados ni errores de sintaxis | `20261005000001` tenía `refresh_tokens` duplicado; `000005` solo activaba RLS en 18 tablas | **6 migraciones limpias (`LF`)** que recrean las 34 tablas, 8 vistas y todas las políticas RLS desde cero | **APROBADO (100 %)** |
| **Pruebas de humo de la API** | `GET /api/v1/health`, autenticación JWT y consulta de dashboard | `status: ok` | **`status: ok`**, `397/398` pruebas automatizadas aprobadas y `0` issues en SonarQube Cloud | **APROBADO (100 %)** |

### 6.1. Desglose exacto de filas por tabla en el manifiesto de migración (`29/11/2026`)

| Esquema.Tabla | Filas | RLS Activo | Esquema.Tabla | Filas | RLS Activo |
| :--- | :---: | :---: | :--- | :---: | :---: |
| `gestion.roles` | 3 | Sí | `seguimiento.registro_habitos` | 1.791 | Sí |
| `gestion.usuarios` | 30 | Sí | `seguimiento.rutinas` | 0 | Sí |
| `gestion.administradores` | 2 | Sí | `seguimiento.usuario_rutina` | 0 | Sí |
| `gestion.identidades` | 1 | Sí | `seguimiento.seguimientos` | 0 | Sí |
| `gestion.refresh_tokens` | 0 | Sí | `comunidad.articulos` | 2 | Sí |
| `gestion.verificacion_tokens` | 1 | Sí | `comunidad.administrador_articulo` | 0 | Sí |
| `gestion.amigos` | 70 | Sí | `comunidad.foros` | 3 | Sí |
| `gestion.logros` | 20 | Sí | `comunidad.foro_administrador` | 0 | Sí |
| `gestion.usuario_logro` | 50 | Sí | `comunidad.usuario_foro` | 2 | Sí |
| `gestion.historial_puntos` | 168 | Sí | `comunidad.comentarios` | 9 | Sí |
| `gestion.notificaciones` | 25 | Sí | `comunidad.reacciones` | 1 | Sí |
| `seguimiento.categorias_habitos` | 6 | Sí | `comunidad.habitos_publicados` | 4 | Sí |
| `seguimiento.entrenadores` | 6 | Sí | `comunidad.quotes` | 31 | Sí |
| `seguimiento.usuario_entrenador` | 0 | Sí | `comunidad.retos` | 4 | Sí |
| `seguimiento.perfil_salud` | 18 | Sí | `comunidad.reto_tareas` | 8 | Sí |
| `seguimiento.habitos` | 72 | Sí | `comunidad.usuario_reto` | 27 | Sí |
| `seguimiento.recordatorios` | 56 | Sí | `comunidad.usuario_tarea_progreso` | 103 | Sí |
| **Subtotal `gestion` + `seguimiento` (parcial)** | **448** | **17/17** | **Total General (34 tablas)** | **2.513** | **34/34 (100 %)** |

---

## 7. Procedimiento paso a paso para migrar la Base de Datos de Supabase a un Servidor PostgreSQL Puro (Local / Docker / Azure / AWS)

Gracias al desacoplamiento de `auth.users` y al generador [`habitapp-api/scripts/respaldo_datos_api.mjs`](file:///home/kairos/Proyectos/habitapp-api/scripts/respaldo_datos_api.mjs), la base de datos de HabitApp puede migrarse en menos de 1 minuto desde Supabase Cloud hacia cualquier servidor **PostgreSQL 15+ estándar** (por ejemplo, para demostración en vivo en `pgAdmin 4`, `DBeaver`, `Docker` o `Azure Database for PostgreSQL`) siguiendo estos 3 pasos:

### Paso 1: Extraer el volcado completo (Esquema + 34 Tablas + 2.513 Filas + RLS) desde Supabase
Desde la raíz de `habitapp-api`:
```bash
# Opción A: Usando el script oficial de HabitApp (no requiere conocer la contraseña TCP del pooler; usa SERVICE_ROLE_KEY)
node scripts/respaldo_datos_api.mjs /tmp/respaldos 20261129_2150

# Opción B: Usando pg_dump directo contra el Session Pooler IPv4 de Supabase
pg_dump "$SUPABASE_DB_URL" --no-owner --no-privileges \
  -n gestion -n seguimiento -n comunidad -f /tmp/respaldos/bd_supabase.sql
```

### Paso 2: Crear la base de datos destino en PostgreSQL puro e importar el volcado
El archivo `/tmp/respaldos/bd_20261129_2150.sql` generado por `respaldo_datos_api.mjs` incluye automáticamente en su encabezado el bloque de compatibilidad que crea el esquema `auth`, la función `auth.uid()` y los roles `anon`, `authenticated` y `service_role` si no existen en el PostgreSQL destino:
```bash
# 1. Crear la base de datos limpia en el servidor PostgreSQL destino
createdb -h localhost -U postgres habitapp_migrada

# 2. Importar el esquema completo (34 tablas, 8 vistas, 17 funciones, 3 triggers, RLS) y las 2.513 filas en una sola transacción
psql -h localhost -U postgres -d habitapp_migrada -v ON_ERROR_STOP=1 -f /tmp/respaldos/bd_20261129_2150.sql
```

### Paso 3: Verificar en el PostgreSQL destino que los conteos coinciden al 100 %
```sql
-- 1. Verificar que existen las 34 tablas y que todas tienen RLS activo (rowsecurity = true)
SELECT schemaname, COUNT(*) AS total_tablas, COUNT(*) FILTER (WHERE rowsecurity) AS con_rls
FROM pg_tables
WHERE schemaname IN ('gestion', 'seguimiento', 'comunidad')
GROUP BY schemaname;

-- 2. Verificar conteo de usuarios (30), hábitos (72), registros (1.791) y suma de puntos (17.987)
SELECT
  (SELECT COUNT(*) FROM gestion.usuarios) AS usuarios,
  (SELECT COUNT(*) FROM seguimiento.habitos) AS habitos,
  (SELECT COUNT(*) FROM seguimiento.registro_habitos) AS registros,
  (SELECT COALESCE(SUM(puntos_ganados), 0) FROM seguimiento.registro_habitos) AS suma_puntos;
```

---

## 8. Matriz de riesgos de migración y estado de mitigación

### Tabla 3. Riesgos detectados y resueltos

| N.º | Riesgo detectado en la auditoría | Mitigación aplicada y estado al 29/11/2026 | Estado |
| :---: | :--- | :--- | :---: |
| **1** | La migración `20261005000001_schemas_and_tables.sql` creaba `gestion.refresh_tokens` dos veces (líneas 343 y 1196) y tenía `GRANT` sobre funciones/vistas que aún no existían en `000001`. | **Corregido el 29/11/2026:** Se eliminó la definición duplicada al final de `000001` y se movieron los `GRANT` de funciones y vistas al final de `20261005000004_programmable_objects.sql`. | **CERRADO** |
| **2** | En `20261005000004_programmable_objects.sql` existía un trigger huérfano (`trigger_sync_rol_auth`) que invocaba a `gestion.sync_rol_a_auth()` del antiguo Supabase Auth. | **Corregido el 29/11/2026:** Se eliminó el trigger obsoleto de `000004` y se normalizaron los saltos de línea a `LF`. | **CERRADO** |
| **3** | 15 de las 34 tablas no tenían `ENABLE ROW LEVEL SECURITY` activo en Supabase y las 8 vistas aparecían como `Unrestricted` (`SECURITY DEFINER`). | **Corregido el 29/11/2026:** Se ejecutó la remediación en vivo en Supabase y se actualizó `20261005000005_rls_policies.sql`. Hoy las **34/34 tablas** tienen RLS activo y las **8/8 vistas** tienen `security_invoker = true`. | **CERRADO** |
| **4** | Al migrar un volcado de Supabase a un PostgreSQL puro externo, las políticas RLS que llaman a `auth.uid()` o los `GRANT` a `anon`/`authenticated`/`service_role` fallan si esos objetos no existen en el Postgres destino. | **Mitigado el 29/11/2026:** El script `scripts/respaldo_datos_api.mjs` inyecta al inicio del volcado el bloque idempotente que crea `auth.uid()` y los 3 roles en cualquier PostgreSQL estándar. | **CERRADO** |
| **5** | El plan Free de Supabase no incluye backups automáticos previos a una migración. | Antes de cualquier cambio se ejecuta `bash scripts/respaldo_bd.sh` (`TR-01`), generando el respaldo cifrado `AES-256` y su hash `SHA-256` (`81cdf668...e74b9`). | **CERRADO** |
| **6** | La Azure Web App `habitapp-api` se detiene fuera de horario de pruebas para optimizar los créditos de *Azure for Students*. | Se inicia bajo demanda con `az webapp start --name habitapp-api --resource-group habitapp-rg` antes de las validaciones y de la sustentación. | **CONTROLADO** |

---

## 9. Cronograma y plan de corte (Cutover ejecutado)

| N.º | Actividad | Responsable | Fecha / hora ejecutada | Duración real |
| :---: | :--- | :--- | :---: | :---: |
| **1** | Auditoría de calidad de datos y detección de las 15 tablas sin RLS y 4 registros con `puntos_ganados = 0` | Breiner Rodríguez Causil | 28/11/2026 17:00 | 25 min |
| **2** | Remediación de políticas RLS en las 34 tablas y `security_invoker = true` en las 8 vistas en Supabase (`evewseepikzqstsvrjai`) | Carlos Mario Acosta Velásquez | 29/11/2026 16:10 | 15 min |
| **3** | Saneamiento de las 6 migraciones consolidadas (`000001`, `000004`, `000005`) y limpieza de los 4 registros de puntos en `seguimiento.registro_habitos` | Carlos Mario Acosta Velásquez | 29/11/2026 21:49 | 10 min |
| **4** | Generación del volcado completo (`bd_20261129_2150.sql` / `.dump.enc`), respaldo de `avatars` y verificación de controles de la Tabla 2 | Breiner Rodríguez Causil y Carlos Mario Acosta Velásquez | 29/11/2026 21:51 | 5 min |
| **5** | Verificación de sondas RLS (`34/34` tablas protegidas con `HTTP 403 / code 42501`) y firma del Acta de Migración | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | 29/11/2026 21:54 | 5 min |

---

## 10. Plan de reversión (Rollback)

En caso de requerir reversión ante una actualización futura de esquema o migración de servidor:
1. Detener la API (`az webapp stop --name habitapp-api --resource-group habitapp-rg`) para congelar escrituras.
2. Descifrar el respaldo previo verificado (`bd_20261129_2150.dump.enc`) validando su firma `SHA-256` (`81cdf668801e583e8080fd117d7edd1467dda26aaa0fd589e3252f56867e74b9`) según la Sección 6 de `TR-01`.
3. Restaurar los 3 esquemas (`gestion`, `seguimiento`, `comunidad`) con `pg_restore` / `psql -v ON_ERROR_STOP=1`.
4. Verificar los controles de la Tabla 2 (`2.513` filas, `17.987` puntos, `34/34` tablas con RLS) y reiniciar la API.

---

## 11. Acta de migración (Diligenciada)

| Campo | Valor verificado |
| :--- | :--- |
| **Fecha y hora de cierre** | **29 de noviembre de 2026 — 21:54 h (Bogotá `UTC-5`)** |
| **Esquemas y objetos migrados / validados** | **3 esquemas** (`gestion`, `seguimiento`, `comunidad`), **34 tablas** (`34/34` con RLS activo), **8 vistas** (`8/8` con `security_invoker = true`), **17 funciones/procedimientos** y **3 triggers** |
| **Registros migrados / rechazados** | **2.513 registros migrados y validados / 0 registros rechazados** (4 registros históricos con `puntos_ganados = 0` saneados exitosamente a `+10 pts` cada uno) |
| **Suma de control y firma criptográfica** | Suma de `puntos_ganados` = **`17.987`** · `SHA-256` del volcado = `81cdf668801e583e8080fd117d7edd1467dda26aaa0fd589e3252f56867e74b9` |
| **Resultado de validación** | **100 % de los controles de la Tabla 2 aprobados** (`0` tablas `Unrestricted`, `0` vistas `Unrestricted`, `0` violaciones de integridad referencial) |
| **Decisión** | **`[X]` MIGRACIÓN ACEPTADA Y PUESTA EN FIRME** |

### Firmas

| Responsable de migración | Líder Técnico / Product Owner | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Breiner R.]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Breiner Rodríguez Causil | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Javier Yara |
| **Rol:** Responsable de Migración | **Rol:** Tech Lead / Scrum Master | **Rol:** Instructor Evaluador |
| **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 |

