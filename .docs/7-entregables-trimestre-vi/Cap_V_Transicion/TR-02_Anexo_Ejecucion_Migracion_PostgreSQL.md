# CAPÍTULO V · TR-02 (ANEXO) — Ejecución y Evidencias de Migración a PostgreSQL Estándar

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Acta técnica de ejecución práctica, restauración y validación de la migración de HabitApp desde Supabase Cloud hacia PostgreSQL 15+ estándar*  
> **FASE: EJECUCIÓN Y VERIFICACIÓN DE TRANSICIÓN**

---

## Ficha del documento

| Campo | Valor |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — plataforma de seguimiento de hábitos, gamificación y comunidad (API NestJS v1.5.0 + app móvil Flutter v1.1.0 + web Next.js v1.0.1) |
| **Ficha** | 3278641 |
| **Equipo / Autores** | Carlos Mario Acosta Velásquez<br>Breiner Rodríguez Causil<br>Juan Esteban Díaz Galindo<br>Nicolás Estiben Crispoca Caicedo |
| **Instructor(es)** | Víctor Cortés · Javier Yara · Zaida Ojeda |
| **Criterio de evaluación** | Trimestre 6 — En el proyecto se evidencia un plan de instalación, plan de respaldo, plan de migración y capacitación. |
| **Versión del documento** | 1.0 |
| **Fecha** | 08/12/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 03/12/2026 | Carlos Mario Acosta Velásquez | Creación del anexo técnico de ejecución y matriz de evidencias para migración Supabase → PostgreSQL 15+ |
| 1.0 | 08/12/2026 | Equipo HabitApp (Ficha 3278641) | Estructuración del protocolo reproducible paso a paso, consultas de auditoría, conexión de `habitapp-api` y espacios de evidencia visual |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | *[Firma: Equipo HabitApp]* | 08/12/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 08/12/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara / Zaida Ojeda | | |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento principal asociado** | [`TR-02 Plan de Migracion.md`](./TR-02%20Plan%20de%20Migracion.md) |
| **Documento que lo precede** | [`TR-01 Plan de Respaldo y Recuperacion.md`](./TR-01%20Plan%20de%20Respaldo%20y%20Recuperacion.md) |
| **Documento que lo sucede** | [`TR-03_Plan_de_Capacitacion.md`](./TR-03_Plan_de_Capacitacion.md) |
| **Norma / referente principal** | ISO/IEC/IEEE 12207 §6.4.10 (Transición) · DAMA-DMBOK |

---

## Contenido

1. [Propósito del anexo y alcance](#1-propósito-del-anexo-y-alcance)
2. [Prerrequisitos del entorno destino](#2-prerrequisitos-del-entorno-destino)
3. [Ejecución paso a paso de la migración (Supabase → PostgreSQL)](#3-ejecución-paso-a-paso-de-la-migración-supabase--postgresql)
   * [Fase 1 — Verificación y respaldo previo del origen (Supabase)](#fase-1--verificación-y-respaldo-previo-del-origen-supabase)
   * [Fase 2 — Creación de la instancia destino en PostgreSQL 15+](#fase-2--creación-de-la-instancia-destino-en-postgresql-15)
   * [Fase 3 — Extracción y carga del esquema consolidado y datos reales](#fase-3--extracción-y-carga-del-esquema-consolidado-y-datos-reales)
   * [Fase 4 — Validación de integridad referencial, conteos y RLS](#fase-4--validación-de-integridad-referencial-conteos-y-rls)
   * [Fase 5 — Prueba de conectividad de `habitapp-api` contra el PostgreSQL migrado](#fase-5--prueba-de-conectividad-de-habitapp-api-contra-el-postgresql-migrado)
4. [Registro consolidado de evidencias fotográficas](#4-registro-consolidado-de-evidencias-fotográficas)
5. [Lista de chequeo y dictamen de cierre](#5-lista-de-chequeo-y-dictamen-de-cierre)

---

## 1. Propósito del anexo y alcance

Este anexo documenta la **ejecución real y verificable** del procedimiento planificado en [`TR-02 Plan de Migracion.md`](./TR-02%20Plan%20de%20Migracion.md), demostrando que el modelo de datos completo de **HabitApp** (**3 esquemas**: `gestion`, `seguimiento`, `comunidad`; **34 tablas** con Row Level Security; **8 vistas** con `security_invoker = true`; **17 funciones**; **3 triggers** y las identidades desacopladas de `auth.users`) opera de forma autónoma sobre cualquier instancia **PostgreSQL 15+ estándar** (local, Docker, Azure Database for PostgreSQL o servidor dedicado).

---

## 2. Prerrequisitos del entorno destino

| Requisito | Especificación mínima verificada | Propósito |
| :--- | :--- | :--- |
| **Motor destino** | PostgreSQL `15.x` o `16.x` (local o contenedor Docker `postgres:15-alpine`) | Garantizar compatibilidad exacta de tipos (`uuid`, `smallint[]`, `timestamptz`) y políticas RLS |
| **Cliente CLI / GUI** | `psql` (`postgresql-client`), `Node.js 22 LTS`, opcional `DBeaver` / `pgAdmin 4` | Ejecutar scripts de exportación, importación y verificación visual |
| **Credenciales origen** | Archivo `habitapp-api/.env` con `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` | Extraer los datos completos en orden topológico sin alterar producción |
| **Migraciones base** | Carpeta `habitapp-api/supabase/migrations/` (`20261005000001` a `20261023000001`) | Recrear DDL, constraints, índices, funciones/vistas/triggers y RLS |

---

## 3. Ejecución paso a paso de la migración (Supabase → PostgreSQL)

### Fase 1 — Verificación y respaldo previo del origen (Supabase)

Antes de ejecutar cualquier traslado de datos, se ejecuta el script de respaldo completo para generar la copia cifrada de seguridad (`TR-01`) y validar las métricas de origen:

```bash
cd /home/kairos/Proyectos/habitapp-api
bash scripts/respaldo_bd.sh
```

> **[ESPACIO PARA CAPTURA 1 — Respaldo previo exitoso y estado origen]**  
> *Qué capturar:* Terminal mostrando la ejecución de `scripts/respaldo_bd.sh` o el estado inicial de tablas/conteos en Supabase antes de migrar.  
> ![Evidencia 1 — Respaldo previo e inventario origen](./imagenes/TR-02_anexo_evidencia_1_respaldo_origen.png)

---

### Fase 2 — Creación de la instancia destino en PostgreSQL 15+

Se inicializa una base de datos limpia en PostgreSQL estándar (por ejemplo `habitapp_migrada` en PostgreSQL local o contenedor Docker `pg-habitapp-destino`):

```bash
# Opción A: Instancia PostgreSQL local
createdb -h 127.0.0.1 -U postgres habitapp_migrada

# Opción B: Contenedor Docker limpio de PostgreSQL 15
docker run --rm -d \
  --name pg-habitapp-migracion \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=habitapp_pg_pass \
  -e POSTGRES_DB=habitapp_migrada \
  -p 5439:5432 \
  postgres:15-alpine
```

> **[ESPACIO PARA CAPTURA 2 — Instancia destino PostgreSQL 15+ creada y en ejecución]**  
> *Qué capturar:* Terminal con `docker ps` / `createdb` o ventana de `pgAdmin 4` / `DBeaver` mostrando la base de datos vacía `habitapp_migrada`.  
> ![Evidencia 2 — Instancia destino PostgreSQL 15+ creada](./imagenes/TR-02_anexo_evidencia_2_instancia_destino.png)

---

### Fase 3 — Extracción y carga del esquema consolidado y datos reales

1. **Generación del volcado SQL autónomo desde Supabase** (incluye automáticamente en el encabezado la creación de `auth.uid()` y los roles base de compatibilidad, las 6 migraciones limpias y los `INSERT` en orden topológico para las 34 tablas):

```bash
cd /home/kairos/Proyectos/habitapp-api
mkdir -p /tmp/migracion_pg
node scripts/respaldo_datos_api.mjs /tmp/migracion_pg migracion_final
```

2. **Restauración transaccional en el PostgreSQL destino** (`ON_ERROR_STOP=1` garantiza cero errores silenciosos):

```bash
# Ajustar -p 5432 (local) o -p 5439 (Docker)
PGPASSWORD=habitapp_pg_pass psql \
  -h 127.0.0.1 -p 5439 -U postgres -d habitapp_migrada \
  -v ON_ERROR_STOP=1 \
  -f /tmp/migracion_pg/bd_migracion_final.sql
```

> **[ESPACIO PARA CAPTURA 3 — Exportación desde origen y carga transaccional sin errores en PostgreSQL destino]**  
> *Qué capturar:* Salida en terminal de `node scripts/respaldo_datos_api.mjs` y de `psql -v ON_ERROR_STOP=1` completando los `INSERT` y creación de esquemas con 0 errores.  
> ![Evidencia 3 — Carga de esquema y datos en PostgreSQL destino](./imagenes/TR-02_anexo_evidencia_3_carga_postgresql.png)

---

### Fase 4 — Validación de integridad referencial, conteos y RLS

En la base de datos destino (`habitapp_migrada`) se ejecutan las consultas de auditoría para comprobar paridad exacta frente a Supabase, desacoplamiento total de `auth.users` (`0` llaves foráneas hacia `auth`), cobertura de RLS (`34/34` tablas) y consistencia de puntos:

```sql
-- 1. Verificar esquemas, las 34 tablas y activación de RLS en el destino
SELECT schemaname AS esquema,
       COUNT(*) AS total_tablas,
       COUNT(*) FILTER (WHERE rowsecurity) AS tablas_con_rls
  FROM pg_tables
 WHERE schemaname IN ('gestion', 'seguimiento', 'comunidad')
 GROUP BY schemaname
 ORDER BY schemaname;

-- 2. Verificar 0 dependencias hacia el esquema propietario 'auth' de Supabase
SELECT COUNT(*) AS fks_hacia_auth_supabase
  FROM information_schema.table_constraints tc
  JOIN information_schema.constraint_column_usage ccu
    ON tc.constraint_name = ccu.constraint_name
 WHERE tc.constraint_type = 'FOREIGN KEY'
   AND tc.table_schema IN ('gestion', 'seguimiento', 'comunidad')
   AND ccu.table_schema = 'auth';

-- 3. Comparar conteo de registros y suma de control de puntos en destino
SELECT 'Usuarios migrados'       AS indicador, COUNT(*)::text AS valor FROM gestion.usuarios
UNION ALL
SELECT 'Hábitos migrados',                     COUNT(*)::text          FROM seguimiento.habitos
UNION ALL
SELECT 'Registros de hábitos',                 COUNT(*)::text          FROM seguimiento.registro_habitos
UNION ALL
SELECT 'Logros catálogo',                      COUNT(*)::text          FROM gestion.logros
UNION ALL
SELECT 'Suma puntos ganados',                  COALESCE(SUM(puntos_ganados), 0)::text FROM seguimiento.registro_habitos WHERE completado = true
UNION ALL
SELECT 'Inconsistencias puntos',               COUNT(*)::text          FROM seguimiento.registro_habitos WHERE completado = true AND puntos_ganados <= 0;
```

> **[ESPACIO PARA CAPTURA 4 — Resultados SQL de validación en PostgreSQL destino (`psql` / `pgAdmin` / `DBeaver`)]**  
> *Qué capturar:* Grilla o salida de consola mostrando las **34 tablas con RLS**, **`fks_hacia_auth_supabase = 0`**, los conteos exactos y **`0` inconsistencias**.  
> ![Evidencia 4 — Validación de conteos, RLS y desacoplamiento en destino](./imagenes/TR-02_anexo_evidencia_4_validacion_sql.png)

> **[ESPACIO PARA CAPTURA 5 — Explorador de esquemas (`gestion`, `seguimiento`, `comunidad`) en el PostgreSQL destino]**  
> *Qué capturar:* Vista del árbol de objetos en `DBeaver` / `pgAdmin 4` o `\dt gestion.*` mostrando las tablas, vistas y triggers ya creados en el servidor destino.  
> ![Evidencia 5 — Esquemas y objetos migrados en PostgreSQL destino](./imagenes/TR-02_anexo_evidencia_5_esquemas_destino.png)

---

### Fase 5 — Prueba de conectividad de `habitapp-api` contra el PostgreSQL migrado

Para comprobar que la aplicación opera correctamente tras la transición, se verifica la consulta real de datos desde el cliente/API (login JWT propio + lectura de hábitos + actualización de contraseña o dashboard) y el manifiesto JSON generado por `respaldo_datos_api.mjs`:

```bash
cat /tmp/migracion_pg/manifiesto_migracion_final.json
```

> **[ESPACIO PARA CAPTURA 6 — Manifiesto de control JSON y prueba funcional de la API / Frontend]**  
> *Qué capturar:* Contenido de `manifiesto_migracion_final.json` junto con la respuesta `HTTP 200` de `/api/v1/health` o inicio de sesión en HabitApp operando sobre los datos migrados.  
> ![Evidencia 6 — Manifiesto JSON y verificación funcional post-migración](./imagenes/TR-02_anexo_evidencia_6_prueba_funcional.png)

---

## 4. Registro consolidado de evidencias fotográficas

Diligenciar esta tabla conforme se agreguen las capturas reales en `Cap_V_Transicion/imagenes/`:

| ID Evidencia | Fase asociada | Archivo esperado en `./imagenes/` | Estado | Responsable |
| :---: | :--- | :--- | :---: | :--- |
| **EV-MIG-01** | Fase 1 — Respaldo previo | `TR-02_anexo_evidencia_1_respaldo_origen.png` | `[ ] Pendiente captura` | Carlos Acosta |
| **EV-MIG-02** | Fase 2 — Instancia Postgres 15+ | `TR-02_anexo_evidencia_2_instancia_destino.png` | `[ ] Pendiente captura` | Carlos Acosta |
| **EV-MIG-03** | Fase 3 — Carga SQL transaccional | `TR-02_anexo_evidencia_3_carga_postgresql.png` | `[ ] Pendiente captura` | Carlos Acosta |
| **EV-MIG-04** | Fase 4 — Auditoría SQL y RLS | `TR-02_anexo_evidencia_4_validacion_sql.png` | `[ ] Pendiente captura` | Carlos Acosta |
| **EV-MIG-05** | Fase 4 — Árbol de esquemas destino | `TR-02_anexo_evidencia_5_esquemas_destino.png` | `[ ] Pendiente captura` | Carlos Acosta |
| **EV-MIG-06** | Fase 5 — Manifiesto y prueba API | `TR-02_anexo_evidencia_6_prueba_funcional.png` | `[ ] Pendiente captura` | Carlos Acosta |

---

## 5. Lista de chequeo y dictamen de cierre

| Criterio de aceptación de la migración | Meta esperada | Valor verificado | Cumple |
| :--- | :--- | :--- | :---: |
| Errores durante ejecución del volcado en destino (`ON_ERROR_STOP=1`) | `0` errores | `[ ] 0 errores` | `[ ]` |
| Tablas restauradas con RLS activo (`gestion`, `seguimiento`, `comunidad`) | `34 / 34` tablas | `[ ] 34 / 34` | `[ ]` |
| Dependencias residuales hacia esquema propietario `auth` de Supabase | `0` FKs | `[ ] 0 FKs` | `[ ]` |
| Paridad exacta de filas entre origen y destino | `100 %` coincidencia | `[ ] Verificado` | `[ ]` |
| Inconsistencias en `registro_habitos` (`completado = true` y `puntos <= 0`) | `0` registros | `[ ] 0 registros` | `[ ]` |
| Autenticación JWT y consulta de dashboard operativas | `HTTP 200 OK` | `[ ] Verificado` | `[ ]` |

**Dictamen de ejecución:** `[ ] Aprobado / Migración completada sin pérdida de datos.`  
**Observaciones finales del ejecutor:** `[Registrar fecha, hora de ejecución y entorno destino utilizado (Docker / PostgreSQL local / pgAdmin)]`.

