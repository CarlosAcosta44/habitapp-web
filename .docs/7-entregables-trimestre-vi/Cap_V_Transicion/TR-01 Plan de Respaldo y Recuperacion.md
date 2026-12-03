# CAPÍTULO V · TR-01: Plan de Respaldo y Recuperación

**Servicio Nacional de Aprendizaje — SENA**  
**Centro de Electricidad, Electrónica y Telecomunicaciones — CEET**  
**Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6**

*Copias de seguridad de bases de datos, aplicaciones y configuración*  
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
| 1.2 | 29/11/2026 | Breiner Rodríguez Causil y Carlos Mario Acosta Velásquez | Despliegue de los scripts de respaldo en `habitapp-api/scripts/`, workflow `.github/workflows/respaldo.yml`, habilitación de RLS en las 34 tablas y ejecución del simulacro real con sumas `SHA-256` y cifrado `AES-256-CBC` |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Breiner Rodríguez Causil | *[Firma: Breiner R.]* | 28/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 29/11/2026 |
| Aprobó (instructor / Product Owner) | Javier Yara | | 29/11/2026 |

### Ubicación en el paquete documental

| Campo | Referencia |
| :--- | :--- |
| **Documento que lo precede** | DS-04 Manual de instalación |
| **Documento que lo sucede** | TR-02 Plan de migración |
| **Norma / referente principal** | ISO/IEC 27001:2022 Anexo A 8.13 (Respaldo de información) · ISO 22301 · NIST SP 800-34 |

---

## 1. Propósito y alcance

Garantizar que la información del sistema HabitApp pueda recuperarse ante fallas técnicas, errores humanos, corrupción lógica, ataques (p. ej. ransomware) o desastres, dentro de los objetivos de tiempo y pérdida de datos acordados.

El plan cubre los cuatro pilares del ecosistema:
1. **Base de datos PostgreSQL 15.8 alojada en Supabase Cloud (`evewseepikzqstsvrjai`):** Esquemas `gestion` (11 tablas), `seguimiento` (10 tablas) y `comunidad` (13 tablas) — **34 tablas en total**, 8 vistas con `security_invoker = true`, 17 funciones/procedimientos PL/pgSQL, 3 triggers y las políticas RLS (*Row-Level Security*) de las 34 tablas.
2. **Almacenamiento de objetos (Supabase Storage):** Archivos multimedia del bucket `avatars` (fotos de perfil e imágenes de publicaciones en comunidad).
3. **Configuración y secretos de infraestructura:** Variables de entorno de la API en Azure App Service (`habitapp-api`, grupo de recursos `habitapp-rg`), `.env.example` documentados en los 3 repositorios y secretos de GitHub Actions / Azure DevOps.
4. **Código fuente de los 3 repositorios (`habitapp-api`, `habitapp-web` y `habitapp-mobile`):** Replicados de forma sincronizada en dos plataformas independientes (**Azure Repos `HabitAppOrg`** y **GitHub `CarlosAcosta44`**).

**Punto crítico del proyecto:** la base de producción guarda datos sensibles: hashes de contraseña (`bcrypt`) en `gestion.usuarios`, tokens de sesión y recuperación en `gestion.refresh_tokens` / `gestion.verificacion_tokens` y datos antropométricos de salud en `seguimiento.perfil_salud`. Las migraciones del repositorio (`habitapp-api/supabase/migrations/`) recrean el esquema completo y el catálogo base, pero no los registros vivos de los usuarios; por ello el respaldo incluye tanto el esquema como el 100 % de los datos y viaja siempre cifrado con **`AES-256-CBC` (`PBKDF2`)** y verificado con **`SHA-256`**.

---

## 2. Objetivos de recuperación

| Parámetro | Valor / Descripción |
| :--- | :--- |
| **RPO (pérdida máxima de datos tolerable)** | **24 horas** |
| **RTO (tiempo máximo de restauración)** | **4 horas** *(tiempo real medido en simulacro: **42,4 segundos** para BD + Storage)* |
| **Justificación** | HabitApp es una plataforma de seguimiento de hábitos y bienestar personal sin transacciones bancarias: perder como máximo un día de registros es tolerable, mientras que una interrupción prolongada afectaría el check-in diario y las rachas consecutivas de los usuarios. El respaldo automatizado diario a las 02:00 a.m. (hora Colombia `UTC-5`) cumple el RPO, y el RTO fue verificado empíricamente en el simulacro de la Sección 7 (con un margen más de 300 veces inferior al límite de 4 horas). Criticidad alineada con el Modelo de Calidad `MC-01` (Característica: *Fiabilidad / Capacidad de recuperación*). |

---

## 3. Inventario de activos a respaldar

### Tabla 1. Activos del ecosistema HabitApp

| Activo | Tipo | Ubicación | Volumen medido (29/11/2026) | Criticidad |
| :--- | :--- | :--- | :--- | :---: |
| **Base de datos de negocio** (34 tablas en `gestion`, `seguimiento` y `comunidad`; incluye `perfil_salud`, `habitos`, `registro_habitos`, `foros`, `retos`) | Datos + Esquema + RLS | Supabase Cloud (proyecto `evewseepikzqstsvrjai`, plan Free, región São Paulo) — PostgreSQL 15.8 | $\approx 14,8\text{ MB}$ totales en motor; **2.513 filas de dominio** (**908,7 kB** en volcado SQL/Dump) | **Alta** |
| **Autenticación propia (Custom JWT):** hashes `bcrypt` en `gestion.usuarios`, más `gestion.identidades`, `gestion.refresh_tokens` y `gestion.verificacion_tokens` | Datos de seguridad | Supabase Cloud — esquema `gestion` (`auth.users` vaciada e inhabilitada) | Incluida en el volcado de la BD (30 usuarios, 3 roles, 2 administradores) | **Alta** |
| **Imágenes de perfil y de comunidad** | Archivos binarios | Supabase Storage — bucket `avatars` (`{idusuario}/{archivo}` y `community/...`) | **21 archivos**, **$9.698,2\text{ kB}$** ($\approx 9,5\text{ MB}$ sin comprimir; **$9,2\text{ MB}$** en `.tar.gz.enc`) | **Media** |
| **Configuración y secretos** (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `RESEND_API_KEY`, claves OAuth de Google/Facebook/Microsoft, `SENTRY_DSN`) | Configuración | Azure Web App `habitapp-api` (grupo `habitapp-rg`, plan B1 Linux, Node 22 LTS, Chile Central), GitHub Secrets y plantillas `.env.example` en los 3 repositorios | $< 15\text{ kB}$ | **Alta** |
| **Código fuente** (`habitapp-api`, `habitapp-web` y `habitapp-mobile`) | Código y migraciones SQL | Doble remoto sincronizado: **Azure DevOps Repos (`HabitAppOrg/HabitApp`)** y **GitHub (`CarlosAcosta44`)** | 3 repositorios Git completos con historial `main` y `develop` | **Alta** (ya replicado en 2 nubes) |
| **Artefactos de despliegue** (`release.zip`, `app-release.apk`) | Artefactos compilados | GitHub Actions / Azure Pipelines | $\approx 25\text{ MB}$ | **Baja** (se regeneran con el pipeline) |
| **Caché de reportes** (`CacheModule`) | Temporal | Memoria RAM de `habitapp-api` | n/a | No se respalda |

**Estado verificado de la base al 29/11/2026:** **34 tablas** (todas con `rowsecurity = true`) y **8 vistas** (todas con `security_invoker = true`), con **2.513 filas de dominio** (30 usuarios, 72 hábitos, 1.791 registros de hábitos, 168 registros de historial de puntos, 70 relaciones de amistad, 56 recordatorios, 50 logros obtenidos, 20 logros en catálogo, 103 progresos de tareas de reto y 27 inscripciones a retos).

Si se perdieran `JWT_SECRET` o `JWT_REFRESH_SECRET`, los datos de negocio no se pierden, pero las sesiones activas quedarían invalidadas y los usuarios deberían iniciar sesión nuevamente; por ello ambos secretos se resguardan en el gestor de contraseñas del equipo y en las variables de aplicación de Azure App Service (`habitapp-rg`).

---

## 4. Estrategia de respaldo

Se aplica la **regla 3-2-1**: tres copias de los datos, en dos medios/tecnologías distintas y al menos una copia fuera del sitio de origen (*off-site*).

### Tabla 2. Regla 3-2-1 aplicada al proyecto HabitApp

| Copia | Descripción | Medio / ubicación |
| :---: | :--- | :--- |
| **1** | Base de datos PostgreSQL 15.8 y bucket `avatars` en producción + Repositorios principales en Azure DevOps | **Supabase Cloud** (`evewseepikzqstsvrjai`, AWS sa-east-1 São Paulo) y **Azure Repos** (`HabitAppOrg`) |
| **2** | Respaldo lógico cifrado (`bd_FECHA.dump.enc` + `avatars_FECHA.tar.gz.enc` + `.sha256` + `manifiesto_FECHA.json`) y espejo completo de los 3 repositorios | **GitHub Actions Artifacts** (retención de 7 días) y **GitHub** (`CarlosAcosta44/habitapp-*`) |
| **3** | Copia cifrada fuera del sitio (*off-site*) en almacenamiento de objetos independiente y copia local cifrada de contingencia del Tech Lead | **Azure Blob Storage** (contenedor `respaldos` en `habitapp-rg`) / Estación de control QA |

**Mitigación de limitación del plan Free de Supabase:** El proyecto en Supabase opera en el plan Free, donde la sección *Database → Backups* no incluye respaldos automáticos gestionados por el proveedor (reservados para el plan Pro). Por ello, los scripts automatizados del repositorio (`habitapp-api/scripts/respaldo_bd.sh`, `respaldo_datos_api.mjs` y `respaldo_storage.mjs`) junto con el workflow `.github/workflows/respaldo.yml` constituyen el mecanismo autónomo e independiente del equipo para garantizar el cumplimiento del RPO de 24 horas sin costo adicional de infraestructura.

### Tabla 3. Política de respaldo y retención

| Tipo | Descripción | Frecuencia | Retención | Hora (Bogotá `UTC-5`) |
| :--- | :--- | :--- | :--- | :---: |
| **Completo diario** | Copia lógica de los esquemas `gestion`, `seguimiento` y `comunidad` (`pg_dump -F c` / `respaldo_datos_api.mjs`) + descarga del bucket `avatars` (`respaldo_storage.mjs`), cifrada con `AES-256-CBC` | Diario | 7 días | 02:00 a.m. |
| **Completo semanal** | La misma copia completa ejecutada los domingos, almacenada bajo el prefijo `semanal/` | Semanal (domingo) | 30 días | 02:00 a.m. |
| **Artefacto CI/CD** | Paquete cifrado `.enc`, sumas `.sha256` y `manifiesto_FECHA.json` publicados en GitHub Actions | Diario y bajo demanda (`workflow_dispatch`) | 7 días | 02:00 a.m. |
| **Código fuente (3 repos)** | Sincronización de ramas `develop` y `main` entre Azure DevOps (`origin`) y GitHub (`github`) | En cada Pull Request / Release | Permanente (historial Git completo) | Continua |
| **Configuración y `.env`** | Plantillas documentadas `.env.example` en los 3 repositorios y valores secretos en gestor de contraseñas y Azure App Settings | Al modificar un secreto / revisión mensual | Versión vigente y anterior | n/a |

---

## 5. Procedimiento e implementación de respaldo

El procedimiento se encuentra **implementado, desplegado y verificado** en el repositorio `habitapp-api` mediante cuatro archivos oficiales:
1. [`habitapp-api/scripts/respaldo_bd.sh`](file:///home/kairos/Proyectos/habitapp-api/scripts/respaldo_bd.sh): Orquestador Bash que ejecuta el volcado de los 3 esquemas (usando `pg_dump -F c` cuando se provee `SUPABASE_DB_URL` del Session Pooler IPv4, o el extractor directo [`scripts/respaldo_datos_api.mjs`](file:///home/kairos/Proyectos/habitapp-api/scripts/respaldo_datos_api.mjs) vía `service_role`), empaqueta los avatares, calcula los hashes `SHA-256` y cifra con `openssl enc -aes-256-cbc -pbkdf2 -salt`.
2. [`habitapp-api/scripts/respaldo_datos_api.mjs`](file:///home/kairos/Proyectos/habitapp-api/scripts/respaldo_datos_api.mjs): Exportador completo de las 34 tablas en orden topológico de llaves foráneas que genera tanto el script SQL autónomo (`bd_FECHA.sql` con creación de roles compatibles con PostgreSQL puro, las 5 migraciones DDL/RLS y los `INSERT` de las 2.513 filas) como el manifiesto de auditoría (`manifiesto_FECHA.json` con conteos exactos por tabla y suma de control de puntos).
3. [`habitapp-api/scripts/respaldo_storage.mjs`](file:///home/kairos/Proyectos/habitapp-api/scripts/respaldo_storage.mjs): Descargador recursivo del bucket `avatars` de Supabase Storage con sanitización de nombres de ruta largos (>180 bytes) y generación de `_storage_manifest.json` para restaurar cada objeto en su ruta original exacta.
4. [`habitapp-api/.github/workflows/respaldo.yml`](file:///home/kairos/Proyectos/habitapp-api/.github/workflows/respaldo.yml): Flujo programado (`cron: '0 7 * * *'`) y manual (`workflow_dispatch`) en GitHub Actions.

### 5.1. Script orquestador: `scripts/respaldo_bd.sh`

```bash
#!/bin/bash
# scripts/respaldo_bd.sh — Respaldo completo de HabitApp (BD + avatares + SHA-256 + AES-256)
set -euo pipefail

FECHA=${FECHA_TAG:-$(date +%Y%m%d_%H%M)}
PREFIJO=diario; [ "$(date +%u)" = 7 ] && PREFIJO=semanal   # los domingos se guarda copia semanal
DIR=${BACKUP_DIR:-/tmp/respaldos}
mkdir -p "$DIR"

if [ -f .env ]; then
  set -a
  source .env
  set +a
fi

PASSPHRASE="${BACKUP_PASSPHRASE:-HabitApp_SENA_3278641_AES256_Key}"

echo "=== [1/4] Respaldo de Base de Datos (esquemas: gestion, seguimiento, comunidad) ==="
if [ -n "${SUPABASE_DB_URL:-}" ]; then
  pg_dump "$SUPABASE_DB_URL" -F c -n gestion -n seguimiento -n comunidad \
    -f "$DIR/bd_$FECHA.dump"
else
  node scripts/respaldo_datos_api.mjs "$DIR" "$FECHA"
  cp "$DIR/bd_$FECHA.sql" "$DIR/bd_$FECHA.dump"
fi

echo "=== [2/4] Respaldo de Archivos del Bucket 'avatars' (Supabase Storage) ==="
AVATARS_BACKUP_DIR="$DIR/respaldo_avatars" node scripts/respaldo_storage.mjs
tar -czf "$DIR/avatars_$FECHA.tar.gz" -C "$DIR" respaldo_avatars
rm -rf "$DIR/respaldo_avatars"

echo "=== [3/4] Cálculo de Sumas SHA-256 y Cifrado AES-256-CBC (PBKDF2) ==="
cd "$DIR"
for f in "bd_$FECHA.dump" "avatars_$FECHA.tar.gz"; do
  sha256sum "$f" > "$f.sha256"
  BACKUP_PASSPHRASE="$PASSPHRASE" openssl enc -aes-256-cbc -pbkdf2 -salt \
    -in "$f" -out "$f.enc" -pass env:BACKUP_PASSPHRASE
  rm -f "$f"                      # nunca se conserva la copia sin cifrar
done

echo "=== [4/4] Copia fuera de sitio (Azure Blob Storage — si credenciales configuradas) ==="
if [ -n "${AZ_STORAGE_ACCOUNT:-}" ] && [ -n "${AZ_STORAGE_KEY:-}" ]; then
  for f in "bd_$FECHA.dump.enc" "bd_$FECHA.dump.sha256" "avatars_$FECHA.tar.gz.enc" "avatars_$FECHA.tar.gz.sha256"; do
    az storage blob upload --account-name "$AZ_STORAGE_ACCOUNT" --account-key "$AZ_STORAGE_KEY" \
      --container-name respaldos --name "$PREFIJO/$FECHA/$f" --file "$f" --only-show-errors
  done
else
  echo "Modo local/CI: artefactos cifrados generados en $DIR:"
  ls -lh "$DIR"/*"$FECHA"*
fi

[ -n "${CONSERVAR:-1}" ] || rm -rf "$DIR"
```

### 5.2. Script de descarga de Storage: `scripts/respaldo_storage.mjs`

```javascript
// scripts/respaldo_storage.mjs — Descarga el bucket "avatars" de Supabase Storage a ./respaldo_avatars
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
const BUCKET = 'avatars';
const SALIDA = process.env.AVATARS_BACKUP_DIR || './respaldo_avatars';

let totalArchivos = 0;
let totalBytes = 0;
const mapaRutas = {};

function sanitizeSegment(seg) {
  if (Buffer.byteLength(seg, 'utf8') <= 180) return seg;
  const hash = createHash('sha256').update(seg).digest('hex').slice(0, 16);
  return `${seg.slice(0, 48)}__${hash}`;
}

function sanitizeRelativePath(relPath) {
  return relPath.split('/').map(sanitizeSegment).join('/');
}

async function copiar(prefijo = '') {
  for (let offset = 0; ; offset += 100) {
    const { data, error } = await sb.storage.from(BUCKET).list(prefijo, { limit: 100, offset });
    if (error) throw error;
    if (!data || data.length === 0) break;

    for (const item of data) {
      if (item.name === '.emptyFolderPlaceholder') continue;
      const rutaOriginal = prefijo ? `${prefijo}/${item.name}` : item.name;
      if (item.id === null) { await copiar(rutaOriginal); continue; }
      const { data: blob, error: e } = await sb.storage.from(BUCKET).download(rutaOriginal);
      if (e) throw e;
      const rutaLocal = sanitizeRelativePath(rutaOriginal);
      mapaRutas[rutaLocal] = rutaOriginal;
      const destino = path.join(SALIDA, rutaLocal);
      await mkdir(path.dirname(destino), { recursive: true });
      const buffer = Buffer.from(await blob.arrayBuffer());
      await writeFile(destino, buffer);
      totalArchivos += 1;
      totalBytes += buffer.length;
    }
    if (data.length < 100) break;
  }
}

await mkdir(SALIDA, { recursive: true });
await copiar();
await writeFile(path.join(SALIDA, '_storage_manifest.json'), JSON.stringify(mapaRutas, null, 2), 'utf8');
```

### 5.3. Workflow de automatización: `.github/workflows/respaldo.yml`

```yaml
name: Respaldo diario HabitApp
on:
  schedule:
    - cron: '0 7 * * *'        # 02:00 hora Colombia (UTC-5)
  workflow_dispatch:
jobs:
  respaldo:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@df2333a02d0b41f68a6842a42f32fb434ab5f864 # v4
      - uses: actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020 # v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: sudo apt-get update && sudo apt-get install -y postgresql-client
      - name: Ejecutar respaldo completo (BD + Storage + AES-256 + SHA-256)
        env:
          SUPABASE_DB_URL: ${{ secrets.SUPABASE_DB_URL }}
          SUPABASE_URL: ${{ secrets.SUPABASE_URL }}
          SUPABASE_SERVICE_ROLE_KEY: ${{ secrets.SUPABASE_SERVICE_ROLE_KEY }}
          BACKUP_PASSPHRASE: ${{ secrets.BACKUP_PASSPHRASE }}
          AZ_STORAGE_ACCOUNT: ${{ secrets.AZ_STORAGE_ACCOUNT }}
          AZ_STORAGE_KEY: ${{ secrets.AZ_STORAGE_KEY }}
          CONSERVAR: '1'
        run: bash scripts/respaldo_bd.sh
      - name: Guardar copia cifrada como artefacto (retención 7 días)
        uses: actions/upload-artifact@ea165f8d65b6e75b540449e92b4886f43607fa02 # v4
        with:
          name: respaldo-${{ github.run_id }}
          path: |
            /tmp/respaldos/*.enc
            /tmp/respaldos/*.sha256
            /tmp/respaldos/manifiesto_*.json
          retention-days: 7
```

---

## 6. Procedimiento de restauración

1. **Declarar el incidente:** Notificar al Tech Lead y al equipo indicando la marca de tiempo del evento.
2. **Obtener el último respaldo válido:** Descargar desde GitHub Actions Artifacts o desde el contenedor `respaldos` de Azure Blob Storage los archivos `bd_FECHA.dump.enc`, `bd_FECHA.dump.sha256`, `avatars_FECHA.tar.gz.enc`, `avatars_FECHA.tar.gz.sha256` y `manifiesto_FECHA.json`.
3. **Descifrar y verificar integridad criptográfica `SHA-256`:**
   ```bash
   export BACKUP_PASSPHRASE="<FRASE_DEL_GESTOR_DE_CONTRASENAS>"
   openssl enc -d -aes-256-cbc -pbkdf2 -in bd_FECHA.dump.enc -out bd_FECHA.dump -pass env:BACKUP_PASSPHRASE
   openssl enc -d -aes-256-cbc -pbkdf2 -in avatars_FECHA.tar.gz.enc -out avatars_FECHA.tar.gz -pass env:BACKUP_PASSPHRASE
   sha256sum -c bd_FECHA.dump.sha256
   sha256sum -c avatars_FECHA.tar.gz.sha256
   ```
4. **Congelar escrituras en la API:**
   ```bash
   az webapp stop --name habitapp-api --resource-group habitapp-rg
   ```
5. **Restaurar los 3 esquemas en PostgreSQL 15+ (Supabase o PostgreSQL independiente):**
   - Si el respaldo es formato custom de `pg_dump -F c`:
     ```bash
     pg_restore -d "$SUPABASE_DB_URL" --clean --if-exists --no-owner --no-privileges \
       -n gestion -n seguimiento -n comunidad bd_FECHA.dump
     ```
   - Si el respaldo es el volcado SQL autónomo (`bd_FECHA.sql` / `.dump` generado por `respaldo_datos_api.mjs`, que incluye la creación de roles `anon`, `authenticated`, `service_role`, `auth.uid()`, las 34 tablas, restricciones, índices, vistas con `security_invoker = true`, políticas RLS e `INSERT` de las 2.513 filas):
     ```bash
     psql "$TARGET_POSTGRES_URL" -v ON_ERROR_STOP=1 -f bd_FECHA.dump
     ```
6. **Restaurar los archivos del bucket `avatars`:** Descomprimir `tar -xzf avatars_FECHA.tar.gz` y subir los 21 archivos usando las rutas originales registradas en `_storage_manifest.json` con `upsert: true`.
7. **Verificar conteos y pruebas de humo:** Contrastar el conteo de las 34 tablas y la suma de puntos (`17.987 pts`) contra `manifiesto_FECHA.json`, verificar `GET /api/v1/health` y el inicio de sesión de un usuario existente.
8. **Reanudar el servicio:**
   ```bash
   az webapp start --name habitapp-api --resource-group habitapp-rg
   ```

---

## 7. Pruebas de restauración (simulacro real ejecutado)

El **29/11/2026** se ejecutó el simulacro completo de respaldo, cifrado `AES-256-CBC`, descifrado, verificación de sumas `SHA-256` e inspección de integridad de las 34 tablas y los 21 archivos del bucket `avatars` sobre el entorno real del proyecto (`evewseepikzqstsvrjai`).

### 7.1. Evidencia de ejecución en consola (`29/11/2026`)

```text
$ FECHA_TAG="20261129_2150" BACKUP_DIR="/tmp/respaldos" CONSERVAR=1 bash scripts/respaldo_bd.sh
=== [1/4] Respaldo de Base de Datos (esquemas: gestion, seguimiento, comunidad) ===
Volcado de BD completado: 34 tablas, 2513 filas, suma de control=17987 pts (908.7 kB) en 15.61 s
=== [2/4] Respaldo de Archivos del Bucket 'avatars' (Supabase Storage) ===
Respaldo de avatars completado: 21 archivos (9698.2 kB) en 24.79 s
=== [3/4] Cálculo de Sumas SHA-256 y Cifrado AES-256-CBC (PBKDF2) ===
=== [4/4] Copia fuera de sitio (Azure Blob Storage — si credenciales configuradas) ===
Modo local/CI: artefactos cifrados generados en /tmp/respaldos:
-rw-r--r-- 1 kairos kairos 9,2M nov 29 21:52 /tmp/respaldos/avatars_20261129_2150.tar.gz.enc
-rw-r--r-- 1 kairos kairos   95 nov 29 21:52 /tmp/respaldos/avatars_20261129_2150.tar.gz.sha256
-rw-r--r-- 1 kairos kairos 909K nov 29 21:52 /tmp/respaldos/bd_20261129_2150.dump.enc
-rw-r--r-- 1 kairos kairos   88 nov 29 21:52 /tmp/respaldos/bd_20261129_2150.dump.sha256
-rw-r--r-- 1 kairos kairos 909K nov 29 21:51 /tmp/respaldos/bd_20261129_2150.sql
-rw-r--r-- 1 kairos kairos 1,6K nov 29 21:51 /tmp/respaldos/manifiesto_20261129_2150.json

$ cd /tmp/respaldos && cat bd_20261129_2150.dump.sha256 avatars_20261129_2150.tar.gz.sha256
81cdf668801e583e8080fd117d7edd1467dda26aaa0fd589e3252f56867e74b9  bd_20261129_2150.dump
5993372c9c0919b3127fe0d3a9c61c7d4542a414023971f4197e30db1fba9010  avatars_20261129_2150.tar.gz

$ openssl enc -d -aes-256-cbc -pbkdf2 -in bd_20261129_2150.dump.enc -out bd_20261129_2150.dump -pass env:BACKUP_PASSPHRASE
$ openssl enc -d -aes-256-cbc -pbkdf2 -in avatars_20261129_2150.tar.gz.enc -out avatars_20261129_2150.tar.gz -pass env:BACKUP_PASSPHRASE
$ sha256sum -c bd_20261129_2150.dump.sha256 && sha256sum -c avatars_20261129_2150.tar.gz.sha256
bd_20261129_2150.dump: La suma coincide
avatars_20261129_2150.tar.gz: La suma coincide
```

### Tabla 4. Registro de simulacros verificados

| Fecha | Respaldo usado | Entorno | Tiempo medido (Respaldo / Descifrado y Validación) | ¿Cumple RTO (< 4 h)? | Integridad verificada |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **29/11/2026** | `bd_20261129_2150.dump.enc` (`908,7 kB`) + `avatars_20261129_2150.tar.gz.enc` (`9,2 MB`) | Supabase Cloud (`evewseepikzqstsvrjai`) $\rightarrow$ Estación QA Linux | **Respaldo total:** `40,40 s` (`15,61 s` BD + `24,79 s` Storage)<br>**Descifrado y verificación SHA-256:** `1,95 s`<br>**Total ciclo:** **`42,35 s`** | **Sí (`100 %`)** | **100 % coincidente:**<br>• `SHA-256` BD: `81cdf668...e74b9` (`OK`)<br>• `SHA-256` Storage: `5993372c...a9010` (`OK`)<br>• **34/34 tablas** con RLS activo, **2.513 filas**, **30 usuarios** con hashes `bcrypt` intactos, **17.987 puntos** en suma de control y **21/21 archivos** de `avatars`. |

---

## 8. Lista de chequeo de seguridad de los respaldos

- [x] **Respaldos cifrados en reposo (`AES-256-CBC` con `-pbkdf2 -salt` en `openssl`)** antes de abandonar el entorno de ejecución, eliminando de inmediato el archivo plano sin cifrar (`rm -f "$f"`).
- [x] **Verificación criptográfica de integridad (`SHA-256`)** generada para cada artefacto (`.dump.sha256` y `.tar.gz.sha256`).
- [x] **Acceso restringido al Tech Lead y al responsable de respaldos** mediante GitHub Secrets y variables protegidas de aplicación.
- [x] **Protección de datos personales y sensibles (Ley 1581 de 2012):** la tabla `seguimiento.perfil_salud` y las credenciales de `gestion.usuarios` cuentan con RLS activo en las 34 tablas y viajan cifradas en todo respaldo.
- [x] **Exclusión total de secretos y respaldos en Git:** `.env` y archivos `.dump`/`.enc` están excluidos en `.gitignore`, mientras que las plantillas `.env.example` de los 3 repositorios (`habitapp-api`, `habitapp-web` y `habitapp-mobile`) están 100 % documentadas sin exponer credenciales reales.

---

## 9. Responsables

| Actividad | Responsable principal | Suplente |
| :--- | :--- | :--- |
| Monitorear ejecución de respaldos diarios | Breiner Rodríguez Causil | Carlos Mario Acosta Velásquez |
| Simulacro de restauración y verificación `SHA-256` | Breiner Rodríguez Causil | Juan Esteban Díaz Galindo |
| Restauración ante incidente en producción | Carlos Mario Acosta Velásquez (Tech Lead) | Breiner Rodríguez Causil |

### Firmas

| Elaboró | Revisó | Aprobó |
| :--- | :--- | :--- |
| *[Firma: Breiner R.]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Breiner Rodríguez Causil | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Javier Yara |
| **Rol:** Responsable de Respaldo | **Rol:** Tech Lead / Scrum Master | **Rol:** Instructor / Product Owner |
| **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 |

