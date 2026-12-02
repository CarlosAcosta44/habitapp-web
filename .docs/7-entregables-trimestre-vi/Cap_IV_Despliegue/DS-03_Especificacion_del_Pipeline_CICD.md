# CAPÍTULO IV · DS-03 — Especificación y Evidencia del Pipeline CI/CD

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Integración, aseguramiento de calidad estático, entrega y despliegue continuos*  
> **FASE: PLANEACIÓN Y EJECUCIÓN VERIFICADA**

---

## Ficha del documento

| Campo | Valor |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — plataforma de seguimiento de hábitos, gamificación y comunidad (API NestJS v1.4.0 + app móvil Flutter v1.0.0 + web Next.js v1.2.0) |
| **Ficha** | 3278641 |
| **Equipo / Autores** | Carlos Mario Acosta Velásquez<br>Breiner Rodríguez Causil<br>Juan Esteban Díaz Galindo<br>Nicolás Estiben Crispoca Caicedo |
| **Instructor(es)** | Víctor Cortés · Javier Yara · Zaida Ojeda |
| **Criterio de evaluación** | Trimestre 6 — En el proyecto se evidencia el despliegue del aplicativo según el diseño de la arquitectura en UML (diagrama de despliegue o diagrama de arquitectura de nube). |
| **Versión del documento** | 1.0 |
| **Fecha** | 28/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 29/10/2026 | Nicolás Estiben Crispoca Caicedo y Carlos Mario Acosta Velásquez | Creación del documento a partir de la plantilla |
| 0.2 | 24/11/2026 | Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil y Juan Esteban Díaz Galindo | Incorporación de los workflows reales de GitHub Actions (`azure-deploy.yml`, `build.yml` con commit SHA pinned y `ci.yml`) integrados con SonarQube Cloud y Azure App Service |
| 1.0 | 28/11/2026 | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | Inclusión del pipeline de respaldo automatizado (`respaldo.yml` — `TR-01`), métricas DORA reales y verificación de `0` issues en SonarQube Cloud para los 3 repositorios |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Carlos Mario Acosta Velásquez, Nicolás Estiben Crispoca Caicedo, Breiner Rodríguez Causil y Juan Esteban Díaz Galindo | *[Firma: Equipo HabitApp]* | 24/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 28/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara | | 28/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | DS-02 Plan de instalación |
| **Documento que lo sucede** | DS-04 Manual de instalación |
| **Norma / referente principal** | Prácticas DevOps · ISO/IEC/IEEE 12207 · Métricas DORA |

---

## Contenido

1. [Propósito](#1-propósito)
2. [Herramientas](#2-herramientas)
3. [Diseño del pipeline](#3-diseño-del-pipeline)
4. [Definición real de los pipelines en los 3 repositorios](#4-definición-real-de-los-pipelines-en-los-3-repositorios)
5. [Gestión de secretos](#5-gestión-de-secretos)
6. [Evidencias y resultados de ejecución](#6-evidencias-y-resultados-de-ejecución)
7. [Métricas DORA del proyecto](#7-métricas-dora-del-proyecto)

---

## 1. Propósito

Documentar la arquitectura de pipelines CI/CD que automatiza la compilación, ejecución de pruebas, análisis estático de calidad (SonarQube Cloud), respaldo cifrado de base de datos (`TR-01`) y despliegue continuo del ecosistema **HabitApp** en sus 3 repositorios (`habitapp-api`, `habitapp-web` y `habitapp-mobile`), materializando en producción la topología definida en `DS-01` y exigiendo el cumplimiento de los umbrales de calidad de `MC-01` (`Quality Gate: Passed`, `0` issues y cobertura $\ge 80\ \%$).

---

## 2. Herramientas

| Categoría | Herramienta / Servicio real utilizado en HabitApp |
| :--- | :--- |
| **Control de versiones (Doble Remoto)** | **Azure DevOps Repos** (`HabitAppOrg/HabitApp`) como remoto `origin` y **GitHub** (`CarlosAcosta44`) como remoto `github` sincronizados bajo flujo Gitflow (`main`, `develop`, `feature/*`, `hotfix/*`). |
| **Motor de automatización CI/CD** | **GitHub Actions** (`.github/workflows/` en los 3 repositorios) + integración nativa de despliegue continuo en **Vercel** y **Azure App Service**. |
| **Análisis estático y Quality Gate** | **SonarQube Cloud** (Organización `carlosacosta44`: proyectos `CarlosAcosta44_habitapp-api`, `CarlosAcosta44_habitapp` y `CarlosAcosta44_habitapp-mobile`), **ESLint / TypeScript (`tsc --noEmit`)** y **`flutter analyze`**. |
| **Pruebas automatizadas en CI** | **Jest + Supertest** (`habitapp-api`), **Jest + React Testing Library + Playwright** (`habitapp-web`) y **`flutter_test`** (`habitapp-mobile`) — **398 pruebas en total**. |
| **Registro y almacenamiento de artefactos** | **GitHub Actions Artifacts** (`release.zip` para API NestJS, reportes de cobertura `lcov.info` y respaldos cifrados `bd_FECHA.dump.enc` / `avatars_FECHA.tar.gz.enc`) + **Azure Blob Storage (`respaldos`)**. |
| **Destinos de despliegue** | • **Backend API:** Microsoft Azure App Service (`habitapp-api`, grupo `habitapp-rg`, Chile Central, Node.js 22 LTS).<br>• **Frontend Web:** Vercel Cloud (`https://habitapp-three.vercel.app/`).<br>• **Base de Datos:** Supabase Cloud (`evewseepikzqstsvrjai`, PostgreSQL 15.8). |

---

## 3. Diseño del pipeline

![Figura 1. Etapas del pipeline CI/CD](./imagenes/DS-03_figura1_etapas_pipeline_cicd.png)

*Figura 1. Flujo de etapas del pipeline CI/CD del ecosistema HabitApp*

**Tabla 1. Especificación de etapas del ciclo CI/CD**

| Etapa | Disparador (Trigger) | Acción automatizada | Criterio de éxito (Quality Gate) | Artefacto / Salida |
| :--- | :--- | :--- | :--- | :--- |
| **1. Build & Lint (`ci.yml`)** | `push` / `pull_request` hacia `develop` o `main` | Instalación limpia (`npm ci` / `flutter pub get`), verificación de tipos y linter (`npm run lint`, `flutter analyze`) y compilación (`npm run build`). | `0` errores de compilación y `0` advertencias de linter. | Directorio `dist/` (API), `.next/` (Web) o binario Dart. |
| **2. Pruebas Unitarias y Cobertura (`ci.yml`)** | `push` / `pull_request` hacia `develop` o `main` | Ejecución de suites unitarias (`npm run test:cov` / `flutter test --coverage`). | `100 %` de pruebas unitarias aprobadas (`210/210`) y cobertura $\ge 80\ \%$ (`86,42 %` real). | Reporte `coverage/lcov.info`. |
| **3. Análisis Estático SonarQube (`build.yml`)** | `push` a `develop` o `main` y `pull_request` | Escaneo con `SonarSource/sonarqube-scan-action` (fijado por commit SHA completo por seguridad de cadena de suministro). | **`Quality Gate: Passed`** (`0` Security, `0` Reliability, `0` Maintainability issues, duplicación $< 0,5\ \%$). | Dashboard aprobado en SonarQube Cloud. |
| **4. Empaquetado y Despliegue a Producción (`azure-deploy.yml`)** | `push` a `main` o `workflow_dispatch` | Compilación de `habitapp-api` en Node 22, empaquetado de `release.zip` y despliegue a Azure Web App con `azure/webapps-deploy@v3`. | Despliegue exitoso en `habitapp-rg` y `GET /api/v1/health` respondiendo `HTTP 200 OK`. | `release.zip` desplegado en Azure App Service (`Chile Central`). |
| **5. Respaldo Automatizado (`respaldo.yml` — `TR-01`)** | `cron: '0 7 * * *'` (02:00 a.m. Bogotá) o `workflow_dispatch` | Ejecución de `bash scripts/respaldo_bd.sh` (volcado de 34 tablas + bucket `avatars` + `SHA-256` + cifrado `AES-256-CBC`). | Suma `SHA-256` verificada y artefactos `.enc` publicados sin exponer datos en texto plano. | Artefacto `respaldo-<run_id>` (retención 7 días) + copia en Azure Blob. |

---

## 4. Definición real de los pipelines en los 3 repositorios

A continuación se presentan los archivos YAML reales que operan en producción dentro de la carpeta `.github/workflows/` de los repositorios del proyecto:

### 4.1. Pipeline de Despliegue a Azure App Service (`habitapp-api/.github/workflows/azure-deploy.yml`)

```yaml
name: Build and deploy Node.js app to Azure Web App

on:
  push:
    branches:
      - main
  workflow_dispatch:

env:
  AZURE_WEBAPP_NAME: habitapp-api
  NODE_VERSION: '22.x'

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'

      - name: npm install, build, and test
        run: |
          npm ci --ignore-scripts
          npm run build --if-present

      - name: Zip artifact for deployment
        run: zip -r release.zip . -x "*.git*" -x "src/*"

      - name: Upload artifact for deployment job
        uses: actions/upload-artifact@v4
        with:
          name: node-app
          path: release.zip

  deploy:
    runs-on: ubuntu-latest
    needs: build
    environment:
      name: 'Production'
      url: ${{ steps.deploy-to-webapp.outputs.webapp-url }}
    steps:
      - name: Download artifact from build job
        uses: actions/download-artifact@v4
        with:
          name: node-app

      - name: 'Deploy to Azure Web App'
        id: deploy-to-webapp
        uses: azure/webapps-deploy@02a81bead70021f5284939794bcec79c271ab383 # v3.0.8
        with:
          app-name: ${{ env.AZURE_WEBAPP_NAME }}
          publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
          package: release.zip
```

### 4.2. Pipeline de Calidad Estática con Acciones Fijadas por Commit SHA (`habitapp-api` / `habitapp-web` / `habitapp-mobile/.github/workflows/build.yml`)

```yaml
name: SonarQube
on:
  push:
    branches:
      - develop
      - main
  pull_request:
    types: [opened, synchronize, reopened]
jobs:
  build:
    name: Analyze
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@34e114876b0b11c390a56381ad16ebd13914f8d5 # v4.3.1
        with:
          fetch-depth: 0
      - name: Set up Flutter (en habitapp-mobile)
        uses: subosito/flutter-action@e938fdf56512cc96ef2f93601a5a40bde3801046 # v2.18.0
        with:
          flutter-version: '3.47.0'
          channel: stable
          cache: true
      - name: Install Flutter dependencies
        run: flutter pub get
      - name: Cache SonarQube packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: ~/.sonar/cache
          key: ${{ runner.os }}-sonar
          restore-keys: ${{ runner.os }}-sonar
      - name: SonarQube Scan
        uses: SonarSource/sonarqube-scan-action@70bad232163b09d998ea0707ee80c0ec80798c16 # v8.5.1
        env:
          SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
```

### 4.3. Pipeline de Integración Continua (`habitapp-api/.github/workflows/ci.yml`)

```yaml
name: CI — HabitApp API

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  lint-test-build:
    name: Lint · Test · Build
    runs-on: ubuntu-latest
    steps:
      - name: Checkout código
        uses: actions/checkout@v4

      - name: Configurar Node.js 20 LTS
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Instalar dependencias
        run: npm ci

      - name: Linter (ESLint)
        run: npm run lint

      - name: Tests unitarios con cobertura
        run: npm run test:cov
        env:
          SUPABASE_URL: https://placeholder.supabase.co
          SUPABASE_SERVICE_ROLE_KEY: placeholder_service_role_key
          JWT_ACCESS_SECRET: ci_test_access_secret_minimum_32_characters_long
          JWT_REFRESH_SECRET: ci_test_refresh_secret_minimum_32_characters_long
          RESEND_API_KEY: re_dummy_key_for_ci
          MAIL_FROM: test@habitapp.dev
          FRONTEND_URL: http://localhost:3000

      - name: Build TypeScript
        run: npm run build
```

---

## 5. Gestión de secretos

**Tabla 2. Inventario de secretos de CI/CD y entorno productivo**

| Nombre del Secreto | Almacenado en | Utilizado por | Propósito de seguridad |
| :--- | :--- | :--- | :--- |
| `SONAR_TOKEN` | GitHub Secrets (en los 3 repositorios) | `.github/workflows/build.yml` | Autenticación del escáner oficial de SonarQube Cloud (`carlosacosta44`). |
| `AZURE_WEBAPP_PUBLISH_PROFILE` | GitHub Secrets (`habitapp-api`) | `.github/workflows/azure-deploy.yml` | Credencial XML firmada para publicar `release.zip` en Azure Web App `habitapp-api` (`habitapp-rg`). |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET` | Azure App Service Configuration & GitHub Secrets | `habitapp-api` en producción y `.github/workflows/respaldo.yml` | Conexión autenticada (`service_role`) hacia PostgreSQL 15.8 y Supabase Storage (`evewseepikzqstsvrjai`). |
| `JWT_SECRET` / `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` | Azure App Service Configuration | Módulo `auth` de `habitapp-api` | Firma criptográfica `HS256` de Access Tokens (`15m`) y Refresh Tokens (`7d`). |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Azure App Service Configuration | `src/core/mail/smtp-transport.helper.ts` | Envío seguro (`TLS :465`) de correos de recuperación de contraseña y notificaciones desde `habitapp296@gmail.com`. |
| `BACKUP_PASSPHRASE`, `SUPABASE_DB_URL`, `AZ_STORAGE_ACCOUNT`, `AZ_STORAGE_KEY` | GitHub Secrets (`habitapp-api`) y Gestor de Contraseñas | `.github/workflows/respaldo.yml` (`scripts/respaldo_bd.sh`) | Cifrado `AES-256-CBC` (`PBKDF2`) de los volcados diarios de BD y Storage y carga fuera de sitio (`TR-01`). |

---

## 6. Evidencias y resultados de ejecución verificados

1. **Aprobación del Quality Gate en SonarQube Cloud en los 3 repositorios (`PR-03`):**
   - **`CarlosAcosta44_habitapp-api` (Backend NestJS):** `Quality Gate: Passed` · `0` Security issues · `0` Reliability issues · `0` Maintainability issues · `100 %` Security Hotspots Reviewed · Duplicación `0,4 %`.
   - **`CarlosAcosta44_habitapp` (Frontend Web Next.js):** `Quality Gate: Passed` · `0` Security issues · `0` Reliability issues · `0` Maintainability issues · `100 %` Security Hotspots Reviewed · Duplicación `0,1 %`.
   - **`CarlosAcosta44_habitapp-mobile` (Móvil Flutter):** `Quality Gate: Passed` · `0` Security issues · `0` Reliability issues · `0` Maintainability issues · `100 %` Security Hotspots Reviewed · Duplicación `0,0 %` (con todas las GitHub Actions fijadas por hash SHA de 40 caracteres para eliminar riesgos de *supply-chain*).
2. **Despliegue automatizado en Azure App Service y Vercel:**
   - Ejecución exitosa del job `build` (`release.zip`) y `deploy` (`azure/webapps-deploy@v3`) hacia `https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1/health`.
   - Despliegue continuo de `habitapp-web` en `https://habitapp-three.vercel.app/`.
3. **Ejecución del flujo de respaldo (`TR-01`):**
   - Generación verificada de `bd_20261129_2150.dump.enc` (`908,7 kB`, `SHA-256: 81cdf668...e74b9`) y `avatars_20261129_2150.tar.gz.enc` (`9,2 MB`, `SHA-256: 5993372c...a9010`) en `40,40 segundos`.

---

## 7. Métricas DORA del proyecto HabitApp

**Tabla 3. Indicadores de desempeño DevOps (DORA Metrics) medidos en el Trimestre VI**

| Métrica DORA | Definición | Valor medido en HabitApp | Clasificación DORA |
| :--- | :--- | :--- | :---: |
| **Frecuencia de despliegue (*Deployment Frequency*)** | Despliegues e integraciones a `develop` / `main` por semana | **3 a 5 despliegues por semana** (más de 85 Pull Requests completados entre los 3 repositorios) | **Alta (*High Performer*)** |
| **Tiempo de entrega de cambios (*Lead Time for Changes*)** | Tiempo desde el commit en rama `feature/*` hasta superar CI/SonarQube y desplegar | **$< 25\text{ minutos}$** (`~3 min` en CI + SonarQube Cloud y `~4 min` en despliegue a Azure/Vercel) | **Élite (*Elite*)** |
| **Tasa de fallo de cambios (*Change Failure Rate*)** | Porcentaje de despliegues a producción que requieren reversión o generan incidente crítico | **`0,0 %` en producción** (el `77,8 %` de los defectos fue interceptado en fase de pruebas unitarias/estáticas antes del merge — *Shift-Left Testing*, `PR-09 §6`) | **Élite (*Elite*)** |
| **Tiempo medio de recuperación (*MTTR / Failed Deployment Recovery Time*)** | Tiempo requerido para restaurar el servicio o la base de datos ante un fallo | **`< 15\text{ minutos}$** para redespliegue de API y **`42,35\text{ segundos}$** medidos en el simulacro real de restauración de BD + Storage (`TR-01 §7`) | **Élite (*Elite*)** |

---

## Firmas

| Elaboró | Revisó y Aprobó | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Nicolás Crispoca]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Nicolás Estiben Crispoca Caicedo | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Desarrollador DevOps & Mobile | **Rol:** Tech Lead / Scrum Master | **Rol:** Instructor Evaluador |
| **Fecha:** 28/11/2026 | **Fecha:** 28/11/2026 | **Fecha:** 28/11/2026 |
