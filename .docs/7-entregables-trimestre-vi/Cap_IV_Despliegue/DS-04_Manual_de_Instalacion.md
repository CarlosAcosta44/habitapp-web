# CAPÍTULO IV · DS-04 — Manual de Instalación

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Procedimiento técnico paso a paso para instalar Base de Datos, API Backend, Aplicación Web y Aplicación Móvil*  
> **FASE: EJECUCIÓN Y OPERACIÓN**

---

## Ficha del documento

| Campo | Valor |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — plataforma de seguimiento de hábitos, gamificación y comunidad (API NestJS v1.4.0 + app móvil Flutter v1.0.0 + web Next.js v1.2.0) |
| **Ficha** | 3278641 |
| **Equipo / Autores** | Carlos Mario Acosta Velásquez<br>Breiner Rodríguez Causil<br>Juan Esteban Díaz Galindo<br>Nicolás Estiben Crispoca Caicedo |
| **Instructor(es)** | Víctor Cortés · Javier Yara · Zaida Ojeda |
| **Criterio de evaluación** | Trimestre 6 — En el proyecto se evidencian manuales de instalación, técnico y de usuario. |
| **Versión del documento** | 1.0 |
| **Fecha** | 29/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 24/11/2026 | Nicolás Estiben Crispoca Caicedo, Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil y Juan Esteban Díaz Galindo | Creación del documento a partir de la plantilla |
| 0.2 | 27/11/2026 | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | Actualización a las URLs oficiales de los 3 repositorios (GitHub y Azure DevOps), las 6 migraciones SQL consolidadas en `habitapp-api/supabase/migrations/` y despliegue en Azure App Service |
| 1.0 | 29/11/2026 | Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil, Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo | Sincronización con los archivos `.env.example` documentados de los 3 repositorios, inclusión de instalación sobre PostgreSQL puro (`TR-02`) y versión final aprobada |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Nicolás Estiben Crispoca Caicedo, Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil y Juan Esteban Díaz Galindo | *[Firma: Equipo HabitApp]* | 27/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 29/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara | | 29/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | DS-03 Especificación del pipeline CI/CD |
| **Documento que lo sucede** | TR-01 Plan de respaldo y recuperación |
| **Norma / referente principal** | ISO/IEC/IEEE 26514 (Documentación para usuarios y administradores) · ISO/IEC/IEEE 15289 |

---

## Contenido

1. [Introducción](#1-introducción)
2. [Requisitos de software y herramientas](#2-requisitos-de-software-y-herramientas)
3. [Obtención del código fuente (3 repositorios)](#3-obtención-del-código-fuente-3-repositorios)
4. [Configuración de variables de entorno (`.env`)](#4-configuración-de-variables-de-entorno-env)
5. [Instalación de la base de datos (Supabase o PostgreSQL 15+)](#5-instalación-de-la-base-de-datos-supabase-o-postgresql-15)
6. [Instalación y ejecución del Backend API (`habitapp-api`)](#6-instalación-y-ejecución-del-backend-api-habitapp-api)
7. [Instalación y ejecución de la Aplicación Web (`habitapp-web`)](#7-instalación-y-ejecución-de-la-aplicación-web-habitapp-web)
8. [Instalación de la Aplicación Móvil Android (`habitapp-mobile`)](#8-instalación-de-la-aplicación-móvil-android-habitapp-mobile)
   * [8.1 Compilación del instalador APK](#81-compilación-del-instalador-apk)
   * [8.2 Instalación en el dispositivo Android](#82-instalación-en-el-dispositivo-android)
9. [Verificación integral de la instalación](#9-verificación-integral-de-la-instalación)
10. [Solución de problemas frecuentes (Troubleshooting)](#10-solución-de-problemas-frecuentes-troubleshooting)
11. [Procedimiento de parada y desinstalación](#11-procedimiento-de-parada-y-desinstalación)

---

## 1. Introducción

Este manual describe paso a paso cómo instalar, configurar y poner en marcha desde cero los cuatro componentes del ecosistema **HabitApp** (**Base de Datos PostgreSQL 15.8**, **Backend API NestJS 11 v1.4.0**, **Aplicación Web Next.js 16 v1.2.0** y **Aplicación Móvil Android Flutter 3.47 v1.0.0**), tanto en una estación local de evaluación o desarrollo como en los entornos productivos en la nube (**Supabase Cloud**, **Azure App Service** y **Vercel**).

| Campo | Detalle |
| :--- | :--- |
| **Público objetivo** | Administradores de sistemas, instructores evaluadores, desarrolladores y personal de soporte técnico |
| **Conocimientos previos** | Uso de terminal (Bash / PowerShell), Git, Node.js, Flutter SDK y conceptos básicos de PostgreSQL |
| **Tiempo estimado de instalación completa** | **15 a 25 minutos** |

---

## 2. Requisitos de software y herramientas

Antes de comenzar, verifique en su terminal que cuenta con las siguientes herramientas instaladas:

| Herramienta | Versión requerida / recomendada | Comando de verificación |
| :--- | :--- | :--- |
| **Git** | `2.40+` | `git --version` |
| **Node.js & npm** | **Node.js `22.x LTS`** (mínimo `20.x`) / `npm 10+` | `node -v && npm -v` |
| **Flutter SDK & Dart** | **Flutter `3.47.0`** (`channel stable`) / Dart `3.x` | `flutter --version && flutter doctor` |
| **PostgreSQL Client** | `psql`, `pg_dump`, `pg_restore` `15+` | `psql --version && pg_dump --version` |
| **OpenSSL** | `3.0+` (para respaldos cifrados `TR-01`) | `openssl version` |
| **Azure CLI** *(opcional para administración cloud)* | `2.60+` | `az --version` |

---

## 3. Obtención del código fuente (3 repositorios)

El ecosistema HabitApp está organizado en **3 repositorios independientes** sincronizados tanto en **GitHub (`CarlosAcosta44`)** como en **Azure DevOps (`HabitAppOrg/HabitApp`)**. Clone los tres proyectos en una misma carpeta de trabajo:

```bash
mkdir -p ~/Proyectos && cd ~/Proyectos

# Opción A: Clonar desde GitHub
git clone https://github.com/CarlosAcosta44/habitapp-api.git
git clone https://github.com/CarlosAcosta44/habitapp-web.git
git clone https://github.com/CarlosAcosta44/habitapp-mobile.git

# Opción B (Alternativa): Clonar desde Azure DevOps
# git clone https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-api
# git clone https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-web
# git clone https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-mobile
```

---

## 4. Configuración de variables de entorno (`.env`)

Cada uno de los tres repositorios incluye en su raíz un archivo **`.env.example`** exhaustivamente documentado. Copie cada plantilla a `.env` en su respectivo directorio:

```bash
cp ~/Proyectos/habitapp-api/.env.example ~/Proyectos/habitapp-api/.env
cp ~/Proyectos/habitapp-web/.env.example ~/Proyectos/habitapp-web/.env
cp ~/Proyectos/habitapp-mobile/.env.example ~/Proyectos/habitapp-mobile/.env
```

**Tabla 1. Variables de entorno principales por repositorio**

| Repositorio | Variable | Descripción | Valor de ejemplo / referencia | Obligatoria |
| :--- | :--- | :--- | :--- | :---: |
| **`habitapp-api`** | `PORT` | Puerto HTTP donde escucha NestJS | `4000` | Sí |
| **`habitapp-api`** | `FRONTEND_URL` | Origen principal permitido en CORS y enlaces de correo | `http://localhost:3000` (o `https://habitapp-three.vercel.app`) | Sí |
| **`habitapp-api`** | `SUPABASE_URL` | URL de la instancia Supabase Cloud | `https://evewseepikzqstsvrjai.supabase.co` | Sí |
| **`habitapp-api`** | `SUPABASE_SERVICE_ROLE_KEY` | Clave privada `service_role` del proyecto Supabase | `eyJhbGciOiJIUzI1NiIs...` *(secreto)* | Sí |
| **`habitapp-api`** | `JWT_SECRET` / `JWT_ACCESS_SECRET` | Secreto de firma `HS256` para Access Tokens (`15m`) | Cadena hexadecimal aleatoria de $\ge 64$ caracteres | Sí |
| **`habitapp-api`** | `JWT_REFRESH_SECRET` | Secreto independiente para Refresh Tokens (`7d`) | Cadena hexadecimal aleatoria de $\ge 64$ caracteres | Sí |
| **`habitapp-api`** | `GMAIL_USER` | Cuenta Gmail emisora de correos SMTP | `habitapp296@gmail.com` | Sí |
| **`habitapp-api`** | `GMAIL_APP_PASSWORD` | Contraseña de aplicación de Google (16 caracteres) | `xxxx xxxx xxxx xxxx` *(secreto)* | Sí |
| **`habitapp-web`** | `NEXT_PUBLIC_API_URL` | URL base del backend NestJS (`/api/v1`) | Local: `http://localhost:4000/api/v1`<br>Azure: `https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1` | Sí |
| **`habitapp-mobile`** | `API_URL` | URL base del backend leída por `DioClient` | • Nube Azure: `https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1`<br>• Emulador AVD local: `http://10.0.2.2:4000/api/v1`<br>• USB (`adb reverse`): `http://localhost:4000/api/v1` | Sí |

---

## 5. Instalación de la base de datos (Supabase o PostgreSQL 15+)

Toda la definición oficial de la base de datos reside en **`habitapp-api/supabase/migrations/`** y consta de **6 migraciones SQL consolidadas** que crean los **3 esquemas (`gestion`, `seguimiento`, `comunidad`), las 34 tablas, las restricciones, los 19 índices, las 17 funciones/procedimientos, las 8 vistas con `security_invoker = true`, las políticas RLS de las 34 tablas y el catálogo oficial de 16 logros**:

1. `20261005000001_schemas_and_tables.sql`
2. `20261005000002_constraints.sql`
3. `20261005000003_indexes.sql`
4. `20261005000004_programmable_objects.sql`
5. `20261005000005_rls_policies.sql`
6. `20261023000001_predefined_logros.sql`

### Opción A: Aplicar las 6 migraciones sobre un proyecto limpio de Supabase o PostgreSQL con `psql`

```bash
cd ~/Proyectos/habitapp-api

# Ejecutar las 6 migraciones en orden estricto de numeración:
for f in supabase/migrations/*.sql; do
  echo "Aplicando $f..."
  psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f "$f"
done

# (Opcional — SOLO para entornos de desarrollo/pruebas locales) Cargar datos sintéticos:
# psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f supabase/seed.sql
```

### Opción B: Restaurar el volcado completo (Esquema + 34 Tablas + 2.513 Filas + RLS) en un PostgreSQL 15+ puro (`TR-02`)

```bash
cd ~/Proyectos/habitapp-api

# 1. Generar el volcado SQL autónomo desde Supabase (o descifrar bd_FECHA.dump.enc según TR-01)
node scripts/respaldo_datos_api.mjs /tmp/respaldos 20261129_2150

# 2. Importar en una instancia PostgreSQL 15+ limpia
createdb -h localhost -U postgres habitapp_db
psql -h localhost -U postgres -d habitapp_db -v ON_ERROR_STOP=1 -f /tmp/respaldos/bd_20261129_2150.sql
```

**Verificación de la base de datos:**
```sql
SELECT schemaname, COUNT(*) AS tablas, COUNT(*) FILTER (WHERE rowsecurity) AS con_rls
FROM pg_tables
WHERE schemaname IN ('gestion', 'seguimiento', 'comunidad')
GROUP BY schemaname;
-- Resultado esperado: comunidad (13/13), gestion (11/11), seguimiento (10/10) -> Total: 34 tablas con RLS activo.
```

---

## 6. Instalación y ejecución del Backend API (`habitapp-api`)

### 6.1. En estación local (Desarrollo o Producción local)

```bash
cd ~/Proyectos/habitapp-api

# 1. Instalar dependencias exactas del package-lock.json
npm ci

# 2. Compilar TypeScript a JavaScript (genera la carpeta dist/)
npm run build

# 3. Iniciar en modo desarrollo (con hot-reload):
npm run start:dev
# O iniciar el binario compilado en modo producción:
# npm run start:prod
```

Verifique en otra terminal que el servidor responde en el puerto `4000`:
```bash
curl -s http://localhost:4000/api/v1/health
# Respuesta esperada: {"status":"ok",...}
```
La documentación interactiva **Swagger / OpenAPI 3.0** queda disponible en: `http://localhost:4000/api/docs`.

### 6.2. En la nube (Azure App Service — `habitapp-rg`)

El despliegue en Azure se ejecuta automáticamente al hacer push a `main` mediante `.github/workflows/azure-deploy.yml`. Para encender o detener la instancia manualmente con Azure CLI (gestión de créditos *Azure for Students*):
```bash
# Encender la API en Azure antes de pruebas o sustentación:
az webapp start --name habitapp-api --resource-group habitapp-rg

# Verificar estado de salud en la nube:
curl -s https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1/health

# Detener la API al finalizar la jornada para ahorrar créditos:
az webapp stop --name habitapp-api --resource-group habitapp-rg
```

---

## 7. Instalación y ejecución de la Aplicación Web (`habitapp-web`)

```bash
cd ~/Proyectos/habitapp-web

# 1. Instalar dependencias
npm ci

# 2. Para desarrollo local con Turbopack (en http://localhost:3000):
npm run dev

# 3. Para compilación y ejecución de producción local:
npm run build
npm run start
```

En producción en la nube, `habitapp-web` se despliega automáticamente en **Vercel** (`https://habitapp-three.vercel.app/`) con la variable de entorno `NEXT_PUBLIC_API_URL=https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1`.

---

## 8. Instalación de la Aplicación Móvil Android (`habitapp-mobile`)

### 8.1 Compilación del instalador APK

```bash
cd ~/Proyectos/habitapp-mobile

# 1. Asegurar que existe el archivo .env con la variable API_URL deseada
cp .env.example .env

# 2. Descargar paquetes de pubspec.yaml
flutter pub get

# 3. Verificar que no existen errores de análisis estático
flutter analyze

# 4. Compilar el instalador APK de producción (Release)
flutter build apk --release
```
El archivo instalador se genera en:  
`build/app/outputs/flutter-apk/app-release.apk`

*(Si desea ejecutar directamente en un emulador Android AVD o teléfono conectado por USB en modo depuración, ejecute `flutter run`).*

### 8.2 Instalación en el dispositivo Android

1. Transfiera el archivo `build/app/outputs/flutter-apk/app-release.apk` al teléfono Android (Android 10 o superior) o instálelo directamente por USB mediante ADB:
   ```bash
   adb install -r build/app/outputs/flutter-apk/app-release.apk
   ```
2. Si lo instala abriendo el archivo desde el teléfono, autorice el permiso **Instalar aplicaciones desconocidas** cuando el sistema lo solicite.
3. Al abrir **HabitApp** por primera vez, conceda los permisos de **Notificaciones** (para alarmas locales de hábitos), **Ubicación durante el uso** (para el cálculo GPS *on-device* de especialistas cercanos) y configure el **Desbloqueo Biométrico** desde la sección de Perfil/Ajustes si su teléfono cuenta con sensor de huella o rostro.

---

## 9. Verificación integral de la instalación

- [x] **Base de datos:** Las **34 tablas** existen en `gestion`, `seguimiento` y `comunidad` con **RLS activo (`34/34`)** y las **8 vistas** cuentan con `security_invoker = true`.
- [x] **Backend API:** `GET /api/v1/health` devuelve `HTTP 200 OK` y `/api/docs` renderiza la interfaz de Swagger.
- [x] **Frontend Web:** `http://localhost:3000` (o `https://habitapp-three.vercel.app/`) carga la pantalla de inicio, permite iniciar sesión y muestra el Dashboard de hábitos.
- [x] **App Móvil Android:** Inicia sesión contra `API_URL`, sincroniza los hábitos del usuario, programa recordatorios locales y permite el desbloqueo biométrico.
- [x] **Suite de pruebas:** `npm test` en API (`130/130` unitarias), `npm test` en Web (`48/48` unitarias) y `flutter test` en Móvil (`32/32` unitarias) finalizan 100 % en verde.

---

## 10. Solución de problemas frecuentes (Troubleshooting)

| Síntoma observado | Causa probable | Solución paso a paso |
| :--- | :--- | :--- |
| **La API en Azure responde `HTTP 403: This web app is stopped`** | La Web App `habitapp-api` está detenida para ahorrar créditos de *Azure for Students*. | Ejecute `az webapp start --name habitapp-api --resource-group habitapp-rg` o iníciela desde el Portal de Azure (`habitapp-rg` $\rightarrow$ `habitapp-api` $\rightarrow$ **Start**). |
| **Error de CORS al consumir la API desde el navegador web** | La URL del frontend no coincide con `FRONTEND_URL` ni está listada en `CORS_ORIGINS`. | En `habitapp-api/.env`, asegúrese de que `FRONTEND_URL=http://localhost:3000` y agregue cualquier dominio adicional separado por coma en `CORS_ORIGINS`. |
| **El emulador Android Studio (AVD) no conecta a `localhost:4000`** | En Android AVD, `localhost` apunta al propio teléfono virtual y no al PC anfitrión. | En `habitapp-mobile/.env`, configure `API_URL=http://10.0.2.2:4000/api/v1` (o si usa un teléfono físico por USB, ejecute `adb reverse tcp:4000 tcp:4000`). |
| **No llega el correo de recuperación de contraseña (`/auth/forgot-password`)** | `GMAIL_APP_PASSWORD` vacío o se colocó la contraseña normal de Gmail en vez de la Contraseña de Aplicación de 16 caracteres. | Verifique en `habitapp-api/.env` que `GMAIL_USER=habitapp296@gmail.com` y que `GMAIL_APP_PASSWORD` tenga la contraseña de aplicación de 16 caracteres generada en Google Security. |
| **No suenan los recordatorios locales en Android 13 / 14** | Permiso de notificaciones o de alarmas exactas denegado en los ajustes de Android. | En el teléfono vaya a **Ajustes $\rightarrow$ Aplicaciones $\rightarrow$ HabitApp $\rightarrow$ Notificaciones** y active los permisos de alertas y **Alarmas y recordatorios**. |

---

## 11. Procedimiento de parada y desinstalación

```bash
# 1. Detener servidores locales en ejecución
# Presione Ctrl + C en las terminales donde corren habitapp-api y habitapp-web.

# 2. Detener la Web App en Azure App Service (conservando recursos y configuración)
az webapp stop --name habitapp-api --resource-group habitapp-rg

# 3. Desinstalar la aplicación móvil del dispositivo Android conectado por USB
adb uninstall com.example.habitapp_mobile
# O desde el teléfono: Ajustes -> Aplicaciones -> HabitApp -> Desinstalar.

# 4. Eliminar directorios locales (si desea limpiar la estación de prueba tras respaldar con TR-01)
rm -rf ~/Proyectos/habitapp-api ~/Proyectos/habitapp-web ~/Proyectos/habitapp-mobile
```

---

## Firmas

| Elaboró | Revisó y Aprobó | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Nicolás Crispoca]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Nicolás Estiben Crispoca Caicedo | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Coordinador de Instalación | **Rol:** Tech Lead / Scrum Master | **Rol:** Instructor Evaluador |
| **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 |
