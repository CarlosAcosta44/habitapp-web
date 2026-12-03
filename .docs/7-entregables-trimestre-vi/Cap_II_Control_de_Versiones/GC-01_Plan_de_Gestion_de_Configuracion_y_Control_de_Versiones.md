# CAPÍTULO II · GC-01 — Plan de Gestión de Configuración y Control de Versiones

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *GitFlow · Conventional Commits 1.0.0 · Versionamiento Semántico (SemVer 2.0.0) · Sincronización Dual GitHub y Azure DevOps*  
> **FASE: PLANEACIÓN Y EJECUCIÓN**

---

## Ficha del documento

| Campo | Valor |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — plataforma de seguimiento de hábitos, gamificación y comunidad (API NestJS v1.4.0 + app móvil Flutter v1.0.0 + web Next.js v1.2.0) |
| **Ficha** | 3278641 |
| **Equipo / Autores** | Carlos Mario Acosta Velásquez<br>Breiner Rodríguez Causil<br>Juan Esteban Díaz Galindo<br>Nicolás Estiben Crispoca Caicedo |
| **Instructor(es)** | Víctor Cortés · Javier Yara · Zaida Ojeda |
| **Criterio de evaluación** | Trimestre 6 — En el proyecto se evidencia el uso de sistemas de control de versiones. |
| **Versión del documento** | 1.0 |
| **Fecha** | 20/10/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 15/10/2026 | Carlos Mario Acosta Velásquez | Creación del documento a partir de la plantilla e identificación de los 3 repositorios del ecosistema |
| 0.2 | 18/10/2026 | Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil, Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo | Definición de la estrategia multirepositorio con doble remoto sincronizado (Azure DevOps `origin` y GitHub `github`), protección de ramas y flujo GitFlow |
| 1.0 | 20/10/2026 | Carlos Mario Acosta Velásquez | Integración de automatización con `commitlint`, `husky`, `standard-version` (`SemVer 2.0.0`) y versión final aprobada |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Carlos Mario Acosta Velásquez y Equipo HabitApp | *[Firma: Carlos Acosta]* | 18/10/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 19/10/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara / Zaida Ojeda | | 20/10/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | MC-01 Modelo de calidad y Plantilla de evaluación ISO/IEC 25010 |
| **Documento que lo sucede** | GC-02 Informe de evidencias del repositorio |
| **Norma / referente principal** | IEEE 828-2012 · ISO/IEC/IEEE 12207 §6.3.5 · SemVer 2.0.0 · Conventional Commits 1.0.0 |

---

## Contenido

1. [Introducción](#1-introducción)
   * [1.1 Propósito](#11-propósito)
   * [1.2 Glosario](#12-glosario)
2. [Herramientas y repositorios](#2-herramientas-y-repositorios)
3. [Identificación de elementos de configuración](#3-identificación-de-elementos-de-configuración)
4. [Estrategia de ramificación: GitFlow](#4-estrategia-de-ramificación-gitflow)
   * [4.1 Reglas de protección de ramas](#41-reglas-de-protección-de-ramas)
   * [4.2 Flujo de un cambio](#42-flujo-de-un-cambio)
5. [Convención de commits: Conventional Commits 1.0.0](#5-convención-de-commits-conventional-commits-100)
6. [Versionamiento semántico (SemVer 2.0.0)](#6-versionamiento-semántico-semver-200)
7. [Control de cambios](#7-control-de-cambios)
   * [7.1 Plantilla de Pull Request](#71-plantilla-de-pull-request)
8. [Líneas base y liberaciones](#8-líneas-base-y-liberaciones)
9. [Auditoría de configuración](#9-auditoría-de-configuración)
10. [Archivos mínimos del repositorio](#10-archivos-mínimos-del-repositorio)
11. [Firmas](#11-firmas)

---

## 1. Introducción

### 1.1 Propósito

Establecer las políticas, estándares y herramientas mediante los cuales el equipo desarrollador de **HabitApp** identifica, controla, versiona, audita y libera los elementos de configuración de sus tres repositorios (**`habitapp-api`**, **`habitapp-web`** y **`habitapp-mobile`**), garantizando trazabilidad bidireccional entre las 42 Historias de Usuario (`US001` a `US042`), el código fuente, las 6 migraciones SQL consolidadas, las 398 pruebas automatizadas y las versiones liberadas a producción.

### 1.2 Glosario

| Término | Definición |
| :--- | :--- |
| **Elemento de configuración (EC)** | Artefacto bajo control de versiones cuyo cambio debe ser gestionado formalmente (código fuente, migraciones SQL, suites de prueba, workflows CI/CD, documentación y plantillas `.env.example`). |
| **Línea base (*baseline*)** | Estado formalmente aprobado de un conjunto de EC que sirve de referencia estable; en Git se materializa mediante una etiqueta inmutable (`tag vX.Y.Z`) sobre la rama `main`. |
| **Rama (*branch*)** | Línea de desarrollo independiente dentro del repositorio que aísla el trabajo de una funcionalidad o corrección hasta superar las revisiones y el Quality Gate. |
| **Pull Request (PR)** | Solicitud formal de fusión de una rama temporal hacia `develop` o `main`, sujeta a revisión por pares y a la aprobación automática de los pipelines de CI y SonarQube Cloud. |
| **Tag SemVer** | Etiqueta inmutable bajo el estándar `MAJOR.MINOR.PATCH` (`v1.4.0`, `v1.2.0`, `v1.0.0`) que marca una versión liberada. |

---

## 2. Herramientas y repositorios

El ecosistema **HabitApp** adopta una arquitectura **Multirepositorio (3 repositorios desacoplados)** con **doble remoto sincronizado en paralelo** (**Azure DevOps Repos** como remoto `origin` para gestión académica/Scrum y **GitHub** como remoto `github` integrado con SonarQube Cloud, GitHub Actions, Vercel y Azure App Service).

> **Justificación de la arquitectura Multirepositorio:** Separar el backend (`habitapp-api` en NestJS 11), el cliente web (`habitapp-web` en Next.js 16) y el cliente móvil (`habitapp-mobile` en Flutter 3.47) en tres repositorios independientes permite ciclos de compilación, análisis estático en SonarQube Cloud y despliegue autónomos (Azure App Service para la API, Vercel para la Web y compilación de APK Android para Móvil), evitando que un cambio de interfaz móvil dispare innecesariamente el redespliegue del backend.

**Tabla 1. Inventario oficial de repositorios y herramientas del ecosistema HabitApp**

| Elemento | Herramienta / URL Oficial (Azure DevOps `origin` y GitHub `github`) | Visibilidad | Administrador / Tech Lead |
| :--- | :--- | :---: | :--- |
| **Repositorio 1: Backend API (`habitapp-api`)** | • **Azure DevOps:** `https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-api`<br>• **GitHub:** `https://github.com/CarlosAcosta44/habitapp-api` | Público / Académico | Carlos Mario Acosta Velásquez |
| **Repositorio 2: Frontend Web (`habitapp-web`)** | • **Azure DevOps:** `https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-web`<br>• **GitHub:** `https://github.com/CarlosAcosta44/habitapp-web` | Público / Académico | Carlos Mario Acosta Velásquez |
| **Repositorio 3: App Móvil (`habitapp-mobile`)** | • **Azure DevOps:** `https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-mobile`<br>• **GitHub:** `https://github.com/CarlosAcosta44/habitapp-mobile` | Público / Académico | Carlos Mario Acosta Velásquez |
| **Scripts de Base de Datos y Migraciones SQL** | Carpeta `supabase/migrations/` (`20261005000001` a `20261023000001` + `seed.sql`) y `scripts/respaldo_*.{sh,mjs}` dentro de `habitapp-api` | Versionado en Git | Breiner Rodríguez Causil y Carlos Mario Acosta Velásquez |
| **Paquete Documental Oficial (`.docs/`)** | Carpeta `.docs/` en `habitapp-web` (incluyendo `.docs/7-entregables-trimestre-vi/Cap_I` a `Cap_VII`) | Versionado en Git | Todo el equipo ADSO Ficha 3278641 |
| **Tablero de Gestión Ágil (Scrum / Backlog)** | **Azure Boards** (`https://dev.azure.com/HabitAppOrg/HabitApp/_boards`) | Privado Organización | Carlos Mario Acosta Velásquez (Scrum Master) |
| **Integración, Calidad y Despliegue Continuo (CI/CD)** | **GitHub Actions** (`.github/workflows/`) + **SonarQube Cloud** (`https://sonarcloud.io/organizations/carlosacosta44/projects`) + **Vercel** + **Azure App Service** | Público / Integrado | Carlos Mario Acosta Velásquez y Nicolás Estiben Crispoca Caicedo |

---

## 3. Identificación de elementos de configuración

**Tabla 2. Catálogo de Elementos de Configuración (EC) en los 3 repositorios**

| Tipo de EC | Ejemplos reales en HabitApp | Ubicación en el repositorio | Convención de nombres |
| :--- | :--- | :--- | :--- |
| **Código fuente Backend (`habitapp-api`)** | Controladores, servicios, repositorios, DTOs, guards JWT/Roles y helpers SMTP | `habitapp-api/src/modules/*` y `src/core/*` | `kebab-case.type.ts` (`habits.service.ts`, `smtp-transport.helper.ts`) y clases en `PascalCase` |
| **Código fuente Web (`habitapp-web`)** | Rutas App Router, componentes React 19, Server Actions, servicios y repositorios | `habitapp-web/src/{app,components,actions,services,repositories,domain}` | Componentes en `PascalCase.tsx` (`ComunidadInteractiveView.tsx`), servicios en `kebab-case.service.ts` |
| **Código fuente Móvil (`habitapp-mobile`)** | Pantallas Flutter, providers Riverpod, modelos Freezed y `DioClient` | `habitapp-mobile/lib/{core,features}/*` | `snake_case.dart` (`reports_screen.dart`, `biometric_provider.dart`) |
| **Suites de Pruebas Automatizadas (398 casos)** | Unitarias (`210`), Integración (`82`), Sistema/k6/ZAP (`64`) y Aceptación UAT (`42`) | `habitapp-api/src/**/*.spec.ts`, `test/*.e2e-spec.ts`, `habitapp-web/src/**/*.spec.ts(x)`, `habitapp-mobile/{test,qa_test}/**/*_test.dart` | `*.spec.ts`, `*.e2e-spec.ts` y `*_test.dart` |
| **Base de Datos y Respaldos (`TR-01` / `TR-02`)** | 6 migraciones SQL consolidadas (34 tablas + RLS + 8 vistas) y scripts de backup | `habitapp-api/supabase/migrations/` y `habitapp-api/scripts/` | `YYYYMMDDNNNNNN_descripcion.sql` (`20261005000005_rls_policies.sql`) |
| **Configuración y Calidad** | Plantillas de entorno, configuración de SonarQube, TypeScript y linters | Raíz de cada repo: `.env.example`, `sonar-project.properties`, `.sonarcloud.properties`, `tsconfig.json`, `pubspec.yaml` | Nunca versionar `.env` reales (excluidos en `.gitignore`) |
| **Pipelines CI/CD** | Workflows de análisis SonarQube, CI, despliegue a Azure y respaldo diario | `.github/workflows/` en los 3 repositorios | `build.yml`, `ci.yml`, `azure-deploy.yml`, `respaldo.yml` |
| **Documentación SENA Trimestre VI** | Capítulos I a VII (`MC`, `GC`, `PR-01..09`, `DS-01..04`, `TR-01..04`, `MN-01..02`) | `habitapp-web/.docs/7-entregables-trimestre-vi/` | `CODIGO_Nombre_Documento.md` |

---

## 4. Estrategia de ramificación: GitFlow

![Figura 1. Modelo de ramificación GitFlow aplicado al proyecto](./imagenes/GC-01_figura1_modelo_gitflow.png)

*Figura 1. Modelo de ramificación GitFlow aplicado en los 3 repositorios de HabitApp — Fuente: Adaptado de V. Driessen (2010)*

**Tabla 3. Estructura de ramas GitFlow en HabitApp**

| Tipo de Rama | Se crea desde | Se fusiona en | Propósito en el proyecto | Ciclo de vida |
| :--- | :---: | :---: | :--- | :---: |
| **`main`** | — | — | Código estable de producción. Cada integración dispara el despliegue productivo (`azure-deploy.yml` / Vercel) y se etiqueta con un tag SemVer (`vX.Y.Z`). | Permanente |
| **`develop`** | `main` | `release/*` / `main` | Rama principal de integración continua de los Sprints y validación del Quality Gate en SonarQube Cloud. | Permanente |
| **`feature/<alcance>`** | `develop` | `develop` | Desarrollo de nuevas funcionalidades o mejoras de calidad (ej. `feature/recuperar-contrasena`, `feature/sonar-zero-issues`, `feature/qa-testing-and-coverage`). | Temporal (se elimina tras fusionar el PR) |
| **`release/vX.Y.Z`** | `develop` | `main` y `develop` | Congelamiento de versión candidata, generación de `CHANGELOG.md` y pruebas finales de humo. | Temporal |
| **`hotfix/<descripcion>`** o **`bugfix/<descripcion>`** | `main` o `develop` | `main` y `develop` | Corrección inmediata de defectos detectados en pruebas o despliegue (ej. `hotfix/azure-deploy`, `hotfix/mobile-testing-bugs`). | Temporal |

### 4.1 Reglas de protección de ramas aplicadas

- [x] Las ramas permanentes **`main`** y **`develop`** están protegidas; toda funcionalidad o corrección ingresa mediante **Pull Request (PR)** revisado en GitHub y/o Azure DevOps.
- [x] Se exige al menos **1 aprobación de revisión de código** del Tech Lead antes de completar la fusión.
- [x] El pipeline de análisis estático (**SonarQube Cloud Quality Gate** en `build.yml`) y compilación (`ci.yml`) debe finalizar **100 % en verde (`Passed`)** para autorizar el merge.
- [x] Una vez fusionado el Pull Request en `develop`, la rama temporal `feature/*` se elimina en los remotos (`origin` y `github`) para mantener el grafo limpio.
- [x] La sincronización entre ambos remotos (`origin` en Azure DevOps y `github` en GitHub) mantiene exactamente el mismo hash de commit (`SHA-1`) en `develop` y `main`.

### 4.2 Flujo de un cambio

![Figura 2. Flujo de un cambio desde la historia de usuario hasta la versión](./imagenes/GC-01_figura2_flujo_cambio.png)

*Figura 2. Flujo de trabajo de un cambio desde la Historia de Usuario en Azure Boards hasta la liberación en producción*

---

## 5. Convención de commits: Conventional Commits 1.0.0

![Figura 3. Anatomía de un mensaje de commit convencional](./imagenes/GC-01_figura3_conventional_commits.png)

*Figura 3. Anatomía de un mensaje de commit bajo Conventional Commits 1.0.0 — Fuente: conventionalcommits.org*

En los repositorios de HabitApp la validación del formato de mensajes de commit está automatizada mediante **`@commitlint/cli`**, **`@commitlint/config-conventional`** y el hook **`husky` (`.husky/commit-msg`)**.

**Tabla 4. Tipos de commit estandarizados en HabitApp**

| Tipo | Uso en el proyecto | Impacto en SemVer |
| :--- | :--- | :---: |
| **`feat`** | Nueva funcionalidad de usuario o endpoint (ej. `feat(auth): integrar Gmail SMTP con Nodemailer...`) | **MENOR (`0.X.0`)** |
| **`fix`** | Corrección de un defecto funcional o de calidad (ej. `fix(calidad): reducir complejidad y parametros en ReportsService`) | **PARCHE (`0.0.X`)** |
| **`refactor`** | Reestructuración interna de código sin alterar el contrato externo (ej. `refactor(mail): centralizar transporte Gmail SMTP...`) | — |
| **`test`** | Creación o ajuste de pruebas unitarias, integración o E2E (ej. `test(qa): implementar 130 pruebas unitarias (PR-04)...`) | — |
| **`docs`** | Creación o actualización de documentación en `.docs/` (ej. `docs(calidad): agregar plantilla diligenciada de evaluacion ISO/IEC 25010...`) | — |
| **`ci` / `build`** | Configuración de GitHub Actions, Azure Pipelines, dependencias o SDK (ej. `ci(flutter): fijar versión 3.47.0 de Flutter SDK...`) | — |
| **`chore`** | Tareas de mantenimiento, configuración de SonarQube o releases (`chore(release): 1.4.0`, `chore(sonar): configurar exclusiones...`) | — |
| **`BREAKING CHANGE` o `!`** | Cambio de contrato incompatible hacia atrás en `/api/v1` o esquema de BD | **MAYOR (`X.0.0`)** |

**Ejemplos reales tomados del historial Git de HabitApp:**

```text
feat(auth): integrar Gmail SMTP con Nodemailer para recuperacion de contrasena y notificaciones
refactor(mail): centralizar transporte Gmail SMTP en smtp-transport.helper para eliminar duplicidad en SonarQube
test(qa): implementar 130 pruebas unitarias (PR-04), 82 de integracion (PR-05) y script k6 (PR-06)
fix(security): set allowBackup and usesCleartextTraffic to false in AndroidManifest
docs(calidad): agregar plantilla diligenciada de evaluacion ISO/IEC 25010 y banco de preguntas
```

---

## 6. Versionamiento semántico (SemVer 2.0.0)

![Figura 4. Estructura del número de versión semántica](./imagenes/GC-01_figura4_semver.png)

*Figura 4. Estructura del número de versión semántica (`MAJOR.MINOR.PATCH`) — Fuente: semver.org*

**Tabla 5. Evolución real de versiones SemVer en el ecosistema HabitApp**

| Evento de evolución en el proyecto | Componente | Versión anterior | Nueva versión liberada |
| :--- | :--- | :---: | :---: |
| Primera línea base funcional de la API REST modular en NestJS | `habitapp-api` | `0.1.0` | **`v1.0.0`** |
| Incorporación de módulos de Comunidad, Retos, Reportes y Coach | `habitapp-api` | `v1.0.0` | **`v1.2.0`** |
| Migración a Custom Auth JWT local, OAuth 2.0 y blindaje de seguridad | `habitapp-api` | `v1.2.0` | **`v1.3.0`** |
| Integración de Gmail SMTP, suite de 398 pruebas QA, `0` issues en SonarQube y 34 tablas con RLS | `habitapp-api` | `v1.3.0` | **`v1.4.0`** |
| Aplicación Web Next.js 16 en 4 capas con paneles de Entrenador, Admin y Comunidad | `habitapp-web` | `v1.0.0` | **`v1.2.0`** |
| Primera liberación de la App Móvil Android en Flutter 3.47 con biometría, GPS y alarmas locales | `habitapp-mobile` | `0.1.0` | **`v1.0.0+1`** |

Los tres repositorios se versionan **de forma independiente** según su ciclo de evolución mediante **`standard-version`** (`npm run release`, `release:minor`, `release:patch`), que actualiza automáticamente `package.json`, genera las notas en `CHANGELOG.md` y crea el tag firmado en Git. En `habitapp-mobile`, el archivo `pubspec.yaml` emplea el formato `version: 1.0.0+1` (`versionName+versionCode` exigido por Android).

---

## 7. Control de cambios

Toda solicitud de cambio, nueva funcionalidad o corrección de defecto (`DEF-001` a `DEF-009` en `PR-07`) se registra y vincula a su Historia de Usuario (`US001` a `US042`), se desarrolla en una rama dedicada y se somete a revisión mediante Pull Request antes de integrarse en `develop`.

### 7.1 Plantilla de Pull Request utilizada en el proyecto

```markdown
## Descripción del cambio
Resumen técnico de los cambios implementados y su motivación.
Referencias: US0XX / DEF-00X

## Tipo de cambio (Conventional Commits)
- [ ] feat (Nueva funcionalidad)
- [ ] fix (Corrección de defecto)
- [ ] refactor (Mejora de código / reducción de complejidad SonarQube)
- [ ] test (Pruebas unitarias, integración o sistema)
- [ ] docs (Documentación técnica / entregables SENA)

## Verificación y Pruebas Ejecutadas
- [x] Compilación limpia (`npm run build` / `flutter build apk`)
- [x] Pruebas unitarias y de integración en verde (`npm test` / `flutter test`)
- [x] Linter sin errores ni advertencias (`npm run lint` / `flutter analyze`)
- [x] Quality Gate de SonarQube Cloud en estado **Passed (0 Issues)**
```

---

## 8. Líneas base y liberaciones oficiales

**Tabla 6. Líneas base (*Baselines*) establecidas en el proyecto**

| Línea base | Contenido y alcance verificado | Tag / Referencia Git | Fecha de cierre | Aprobó |
| :--- | :--- | :---: | :---: | :--- |
| **LB-01 Requisitos y Diseño** | 42 Historias de Usuario (`US001` a `US042`), 132 criterios de aceptación y diseño UI Desktop/Móvil | `v0.2.0` (`habitapp-web`) | 16/10/2026 | Carlos Mario Acosta Velásquez / Zaida Ojeda |
| **LB-02 Base de Datos y Esquema Relacional** | 3 esquemas (`gestion`, `seguimiento`, `comunidad`), 34 tablas con RLS activo, 8 vistas `security_invoker`, 17 funciones y 6 migraciones SQL consolidadas | `v1.3.0` / `v1.4.0` (`habitapp-api/supabase/`) | 29/11/2026 | Breiner Rodríguez Causil y Carlos Mario Acosta Velásquez |
| **LB-03 Release Producción Trimestre VI** | Backend `habitapp-api v1.4.0` (Azure), Web `habitapp-web v1.2.0` (Vercel), Móvil `habitapp-mobile v1.0.0` (APK Android), 398 pruebas QA y paquete documental Capítulos I a VII | `v1.4.0` (API) · `v1.2.0` (Web) · `v1.0.0` (Móvil) | 29/11/2026 | Carlos Mario Acosta Velásquez y Equipo HabitApp |

---

## 9. Lista de verificación de auditoría de configuración

- [x] Todos los tags de versión (`v1.0.0`, `v1.2.0`, `v1.3.0`, `v1.4.0`) corresponden a versiones estables con compilación y pruebas exitosas.
- [x] El archivo [`CHANGELOG.md`](file:///home/kairos/Proyectos/habitapp-api/CHANGELOG.md) refleja de forma trazable los commits `feat` y `fix` de cada versión.
- [x] No existen archivos `.env` ni secretos reales versionados en los repositorios; cada repositorio cuenta con su plantilla `.env.example` documentada.
- [x] Los tres repositorios se encuentran **100 % sincronizados (`0` commits de desfase)** entre **Azure DevOps (`origin`)** y **GitHub (`github`)**.
- [x] Los tres proyectos en **SonarQube Cloud** registran **`Quality Gate: Passed` con `0` issues abiertas** en la rama `develop`.

---

## 10. Estructura estándar de archivos de configuración en los repositorios

```text
habitapp-api/ (estructura análoga en habitapp-web y habitapp-mobile)
├── .github/
│   └── workflows/
│       ├── azure-deploy.yml       # Despliegue continuo a Azure App Service
│       ├── build.yml              # Escaneo de calidad en SonarQube Cloud (SHA pinned)
│       ├── ci.yml                 # Linter, pruebas unitarias con cobertura y build
│       └── respaldo.yml           # Respaldo diario cifrado AES-256 (TR-01)
├── .husky/
│   └── commit-msg                 # Hook de validación automática con commitlint
├── scripts/
│   ├── respaldo_bd.sh             # Orquestador de backup BD + Storage + AES-256 + SHA-256
│   ├── respaldo_datos_api.mjs     # Volcado SQL de las 34 tablas compatible con PostgreSQL puro
│   └── respaldo_storage.mjs       # Respaldo recursivo del bucket avatars
├── src/                           # Código fuente modular en Arquitectura Limpia
├── supabase/
│   ├── migrations/                # 6 migraciones SQL consolidadas (34 tablas + RLS + 8 vistas)
│   └── seed.sql                   # Semilla de datos sintéticos para desarrollo
├── test/                          # Pruebas de integración (Supertest), sistema (ZAP) y carga (k6)
├── .env.example                   # Plantilla documentada de variables de entorno
├── .gitignore                     # Exclusión de node_modules, dist, .env y artefactos temporales
├── .sonarcloud.properties         # Configuración del analizador SonarQube Cloud
├── CHANGELOG.md                   # Historial de versiones generado con standard-version
├── commitlint.config.js           # Reglas de Conventional Commits 1.0.0
├── package.json                   # Dependencias, scripts de testing y versionamiento SemVer
├── README.md                      # Guía general del repositorio
└── sonar-project.properties       # Propiedades de cobertura y exclusiones de SonarQube
```

---

## 11. Firmas

| Elaboró y Administró | Coautor de Configuración | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Carlos Acosta]* | *[Firma: Breiner R.]* | |
| **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Breiner Rodríguez Causil | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Tech Lead / Administrador de Repositorios | **Rol:** Desarrollador Backend & BD | **Rol:** Instructor Evaluador |
| **Fecha:** 20/10/2026 | **Fecha:** 20/10/2026 | **Fecha:** 20/10/2026 |
