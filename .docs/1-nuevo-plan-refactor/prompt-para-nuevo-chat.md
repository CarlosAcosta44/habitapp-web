# 🚀 Prompt Oficial para Iniciar el Próximo Chat (Políticas RLS en Supabase, Plan de Respaldo y Migración, y Tareas Finales)

Copia y pega el siguiente bloque al iniciar tu nueva conversación:

```markdown
Hola. Vamos a continuar el trabajo sobre el ecosistema **HabitApp** (Ficha SENA 3278641 — ADSO Trimestre VI). En esta sesión nos vamos a enfocar en **revisar y corregir las políticas RLS (Row-Level Security) de la base de datos en Supabase**, **tomar decisiones clave y cerrar pendientes sobre el Plan de Respaldo y Migración**, y completar las demás tareas finales del proyecto (como los pipelines de CI/CD en Azure DevOps si los requerimos).

---

### 🏗️ 1. Estado Actual del Ecosistema (3 Repositorios y Infraestructura)
El ecosistema consta de 3 repositorios locales sincronizados con dos remotos cada uno (**GitHub `github`** y **Azure DevOps `origin`** en `https://dev.azure.com/HabitAppOrg/HabitApp/_git/...`):

1. **Backend API (`habitapp-api` / `/home/kairos/Proyectos/habitapp-api`):**
   - NestJS 11 modular (`auth`, `users`, `habits`, `community`, `coach`, `admin`, `reports`, `notifications`) bajo `Controllers -> Services -> Repositories -> SupabaseService`.
   - Custom Auth JWT local (`/api/v1/auth/*`) + Recuperación de contraseña y notificaciones por correo con **Nodemailer + Gmail SMTP** (`habitapp296@gmail.com`, centralizado en `src/core/mail/smtp-transport.helper.ts`).
   - Desplegado en **Azure App Service**: Web App `habitapp-api`, Grupo de Recursos **`habitapp-rg`**, Plan `ASP-habitapprg-add8 (B1: 1)`, Región `Chile Central`, Linux Node 22 LTS.
   - Contiene la carpeta oficial de base de datos en **`/home/kairos/Proyectos/habitapp-api/supabase/`** con `seed.sql` y **6 migraciones SQL consolidadas**:
     1. `20261005000001_schemas_and_tables.sql` (3 esquemas: `gestion`, `seguimiento`, `comunidad` — **34 tablas en total**).
     2. `20261005000002_constraints.sql`
     3. `20261005000003_indexes.sql`
     4. `20261005000004_programmable_objects.sql`
     5. `20261005000005_rls_policies.sql`
     6. `20261023000001_predefined_logros.sql`

2. **Frontend Web (`habitapp-web` / `/home/kairos/Proyectos/habitapp-web`):**
   - Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS.
   - Arquitectura en 4 capas (`UI -> Server Actions -> Services -> Repositories -> apiClient`).
   - Contiene toda la documentación oficial del proyecto en **`/home/kairos/Proyectos/habitapp-web/.docs/`**.

3. **Frontend Móvil (`habitapp-mobile` / `/home/kairos/Proyectos/habitapp-mobile`):**
   - Flutter 3.47.0 (`/home/kairos/development/flutter/bin/flutter`) con Riverpod, `DioClient` + `AuthInterceptor`, biometría local, notificaciones locales y GPS *on-device*.

4. **Base de Datos en Supabase Cloud (`evewseepikzqstsvrjai`) y SonarQube Cloud (`carlosacosta44`):**
   - **Supabase Project Reference ID:** `evewseepikzqstsvrjai` (`https://evewseepikzqstsvrjai.supabase.co`, Plan **Free**, PostgreSQL 15.8, ~14,8 MB totales / ~1,85 MB de negocio, 34 tablas en `gestion`, `seguimiento` y `comunidad`, ~2.507 filas).
   - **SonarQube Cloud:** Los 3 proyectos (`CarlosAcosta44_habitapp-api`, `CarlosAcosta44_habitapp` y `CarlosAcosta44_habitapp-mobile`) ya están en **`0` issues (`0` Security, `0` Reliability, `0` Maintainability), `< 0,5 %` de duplicación y `Quality Gate: Passed`** en `develop`.

---

### 📚 2. Documentación Clave en `/home/kairos/Proyectos/habitapp-web/.docs/`
Antes de proponer cambios, ten presentes estos documentos ya actualizados:
- `.docs/0-contexto-y-vision/contexto-proyecto.md`
- `.docs/1-nuevo-plan-refactor/bitacora-reglas-y-directrices-arquitectura.md`
- `.docs/5-calidad-qa/documentos-pruebas-software/PR-01` a `PR-09` (los 9 informes de pruebas con 398 casos ejecutados).
- `.docs/5-calidad-qa/modelo_calidad_iso_25010_y_tecnicas_pruebas.md`
- `.docs/5-calidad-qa/plantilla_evaluacion_iso_25010_habitapp.md` (plantilla completa de ISO/IEC 25010 con las 9 características, incluyendo Seguridad Operacional, y el banco de 35 preguntas).

---

### 🎯 3. Temas Prioritarios que Vamos a Resolver en este Chat

#### Prioridad 1: Auditoría y Corrección de Políticas RLS (Row-Level Security) en Supabase
Actualmente en el panel de **Supabase (`evewseepikzqstsvrjai`) aparecen varias tablas como "Unrestricted" (desprotegidas sin RLS activo)**.
En nuestro diagnóstico previo de `/home/kairos/Proyectos/habitapp-api/supabase/migrations/20261005000005_rls_policies.sql` frente a las **34 tablas** creadas en `20261005000001_schemas_and_tables.sql`, identificamos exactamente qué pasa:
1. **De las 34 tablas, el script `20261005000005_rls_policies.sql` solo tiene `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` para 18 tablas.**
2. **Hay 16 tablas a las que les FALTA el comando `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` en el script (aunque 11 de ellas sí tienen `CREATE POLICY` escritas en ese mismo archivo, en PostgreSQL una política NO se activa si no se ejecuta `ENABLE ROW LEVEL SECURITY` sobre la tabla):**
   - **Tablas que YA tienen `CREATE POLICY` en el script pero les falta `ENABLE ROW LEVEL SECURITY` (11 tablas):**
     `comunidad.articulos`, `comunidad.comentarios`, `comunidad.foros`, `comunidad.reacciones`, `gestion.amigos`, `gestion.logros`, `gestion.notificaciones`, `gestion.roles`, `gestion.usuario_logro`, `seguimiento.categorias_habitos`, `seguimiento.entrenadores`, `seguimiento.recordatorios` (12 con `recordatorios`).
   - **Tablas que NO tienen ni `ENABLE ROW LEVEL SECURITY` ni `CREATE POLICY` en el script (4 tablas):**
     `comunidad.administrador_articulo`, `comunidad.foro_administrador`, `gestion.identidades`, `gestion.verificacion_tokens` (además `gestion.refresh_tokens` tiene `ENABLE ROW LEVEL SECURITY` pero ninguna policy explícita).
3. **Además, también debemos verificar cuáles de esas sentencias ya fueron ejecutadas en la base de datos en vivo de Supabase y cuáles faltan por correr en el SQL Editor.**

#### Prioridad 2: Decisiones sobre el Plan de Respaldo y Plan de Migración
Estamos trabajando con mi compañero Breiner en los documentos del **Plan de Respaldo** y **Plan de Migración** de la base de datos (`evewseepikzqstsvrjai`) y de `habitapp-api` (`habitapp-rg` en Azure):
- Necesitamos definir si dejamos documentado el procedimiento de respaldo con `pg_dump` / `pg_restore` únicamente como plan o si además creamos y ejecutamos el script real de respaldo/restauración (`scripts/backup-db.sh` o similar) para generar la evidencia real en consola (`pg_dump` y `pg_restore` con tiempos medidos) y que los documentos queden 100 % respaldados ante el instructor.

#### Prioridad 3: Otras tareas pendientes del proyecto
- Sincronización final de ramas `develop` / `main` en GitHub y Azure DevOps, y configuración de pipelines en Azure DevOps si lo decidimos.

---

### 📋 4. Tu Primera Tarea al Iniciar
1. Lee `/home/kairos/Proyectos/habitapp-api/supabase/migrations/20261005000001_schemas_and_tables.sql` y `/home/kairos/Proyectos/habitapp-api/supabase/migrations/20261005000005_rls_policies.sql`.
2.Verifica contra la instancia real de Supabase (`evewseepikzqstsvrjai`) qué tablas siguen expuestas o sin RLS activo.
3. Preséntame un resumen claro de:
   - Qué le falta exactamente al script `20261005000005_rls_policies.sql` (y cómo dejar las **34 tablas** con `ENABLE ROW LEVEL SECURITY` y sus políticas coherentes con nuestra arquitectura donde `habitapp-api` usa `service_role`).
   - El bloque SQL listo para tanto actualizar nuestra migración como ejecutarlo en el SQL Editor de Supabase para que las 34 tablas queden 100 % protegidas.
   - Tus recomendaciones concretas para las decisiones del Plan de Respaldo y Migración.
```
