# CAPÍTULO II · GC-02 — Informe de Evidencias del Control de Versiones

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Auditoría empírica del uso de Git, GitFlow, Conventional Commits 1.0.0 y SemVer 2.0.0 en los 3 repositorios del ecosistema*  
> **FASE: EJECUCIÓN E INFORME DE AUDITORÍA**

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
| **Fecha** | 29/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 10/11/2026 | Carlos Mario Acosta Velásquez | Creación del documento y extracción preliminar de métricas de commits y ramas en los 3 repositorios |
| 0.2 | 25/11/2026 | Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil, Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo | Consolidación de métricas de Pull Requests, tags SemVer y sincronización entre Azure DevOps y GitHub |
| 1.0 | 29/11/2026 | Carlos Mario Acosta Velásquez | Auditoría final con `891` commits acumulados, `85+` Pull Requests completados y `100 %` de sincronización en los 3 repositorios |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Carlos Mario Acosta Velásquez y Equipo HabitApp | *[Firma: Carlos Acosta]* | 28/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 29/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara / Zaida Ojeda | | 29/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | GC-01 Plan de gestión de configuración y control de versiones |
| **Documento que lo sucede** | PR-01 Plan maestro de pruebas de software |
| **Norma / referente principal** | IEEE 828-2012 · ISO/IEC/IEEE 12207 §6.3.5 |

---

## Contenido

1. [Datos consolidados de los 3 repositorios](#1-datos-consolidados-de-los-3-repositorios)
2. [Actividad de los repositorios y contribución por integrante](#2-actividad-de-los-repositorios-y-contribución-por-integrante)
3. [Evidencia de la estrategia de ramas (GitFlow)](#3-evidencia-de-la-estrategia-de-ramas-gitflow)
4. [Evidencia de commits convencionales](#4-evidencia-de-commits-convencionales)
5. [Evidencia de versionamiento semántico (SemVer 2.0.0)](#5-evidencia-de-versionamiento-semántico-semver-200)
6. [Indicadores de revisión de código (Pull Requests)](#6-indicadores-de-revisión-de-código-pull-requests)
7. [Lista de auditoría de configuración](#7-lista-de-auditoría-de-configuración)
8. [Hallazgos y acciones de mejora aplicadas](#8-hallazgos-y-acciones-de-mejora-aplicadas)
9. [Conclusión](#9-conclusión)

---

## 1. Datos consolidados de los 3 repositorios

| Campo | `habitapp-api` (Backend NestJS) | `habitapp-web` (Frontend Next.js) | `habitapp-mobile` (App Flutter) | **Consolidado Ecosistema** |
| :--- | :--- | :--- | :--- | :--- |
| **URL GitHub (`github`)** | `https://github.com/CarlosAcosta44/habitapp-api` | `https://github.com/CarlosAcosta44/habitapp-web` | `https://github.com/CarlosAcosta44/habitapp-mobile` | **3 repositorios en GitHub** |
| **URL Azure DevOps (`origin`)** | `https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-api` | `https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-web` | `https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-mobile` | **3 repositorios en Azure Repos** |
| **Ramas permanentes** | `main` (Producción) / `develop` (Integración) | `main` / `develop` | `main` / `develop` | **GitFlow estricto (`main` + `develop`)** |
| **Periodo auditado** | `11/06/2026 – 29/11/2026` | `26/03/2026 – 29/11/2026` | `25/08/2026 – 29/11/2026` | **`26/03/2026 – 29/11/2026`** |
| **Número de colaboradores** | 4 aprendices ADSO | 4 aprendices ADSO | 4 aprendices ADSO | **4 integrantes activos** |
| **Total de commits (`git rev-list --all --count`)** | **`219` commits** | **`499` commits** | **`173` commits** | **`891` commits totales** |
| **Versión actual liberada** | **`v1.4.0`** (`HEAD: 03c6ec8`) | **`v1.2.0`** (`HEAD: 34c11b81`) | **`v1.0.0`** (`HEAD: 57186a8`) | **100 % sincronizado (`origin = github`)** |

---

## 2. Actividad de los repositorios y contribución por integrante

![Figura 1. Commits por semana y por tipo](./imagenes/GC-02_figura1_commits_semana_tipo.png)

*Figura 1. Distribución de actividad de commits por semana y por categoría (`feat`, `fix`, `refactor`, `test`, `docs`, `ci`)*

Al ejecutar `git shortlog -sn --all` en los 3 repositorios y agrupar las identidades locales/remotas de cada integrante del equipo ADSO, se obtiene la siguiente participación real acumulada:

**Tabla 1. Contribución consolidada por integrante en los 3 repositorios (`891` commits)**

| Integrante del Equipo (Ficha 3278641) | Usuario(s) Git registrados | Commits en `habitapp-api` | Commits en `habitapp-web` | Commits en `habitapp-mobile` | **Total Commits** | PR Creados / Fusionados | PR Revisados |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Carlos Mario Acosta Velásquez** *(Tech Lead / Scrum Master)* | `CarlosAcosta44`, `CARLOS MARIO ACOSTA VELASQUEZ`, `Carlos Acosta` | 191 | 266 | 137 | **594** | 48 | 85 |
| **Breiner Rodríguez Causil** *(Backend, BD, Respaldos y Web)* | `rodriguezcausilbreiner-sudo`, `BREINER RODRIGUEZ CAUSIL` | 7 | 135 | 20 | **162** | 18 | 24 |
| **Nicolás Estiben Crispoca Caicedo** *(Mobile Flutter, Web y Despliegue)* | `NicolasCrispoca`, `Nicolas8624`, `NICOLAS ESTIBEN CRISPOCA CAICEDO` | 6 | 87 | 11 | **104** | 12 | 19 |
| **Juan Esteban Díaz Galindo** *(QA, Endpoints y Frontend)* | `Juanes115` | 15 | 11 | 5 | **31** | 7 | 15 |
| **Total Ecosistema HabitApp** | **4 colaboradores oficiales** | **219** | **499** | **173** | **891** | **85** | **143** |

---

## 3. Evidencia de la estrategia de ramas (GitFlow)

### 3.1. Salida real del grafo de ramas (`git log --graph --oneline --decorate`)

```text
# === habitapp-api (Backend NestJS 11) ===
*   03c6ec8 (HEAD -> develop, origin/develop, github/develop) Merged PR 85: Feature/recuperar contrasena
|\  
| * 9d3741c (feature/recuperar-contrasena) refactor(mail): centralizar transporte Gmail SMTP en smtp-transport.helper para eliminar duplicidad en SonarQube
| * 3915612 refactor(mail): centralizar transporte Gmail SMTP en smtp-transport.helper para eliminar duplicidad en SonarQube
| * 78a9cee refactor(mail): limpiar diseno del correo de recuperacion dejando unicamente el boton de enlace directo
| * 87e327f feat(auth): integrar Gmail SMTP con Nodemailer para recuperacion de contrasena y notificaciones
|/  
*   dd54605 Merge pull request #25 from CarlosAcosta44/feature/qa-system-security-tests
|\  
| * e019b07 (feature/qa-system-security-tests) chore(sonar): configurar sonar.coverage.exclusions en sonar-project.properties
| * 17cb480 fix(calidad): reducir complejidad y parametros en ReportsService y agregar workflow de SonarQube
| * ed739ae fix(calidad): resolver issues de Reliability y Maintainability de SonarQube Cloud y configurar .sonarcloud.properties
|/

# === habitapp-web (Frontend Next.js 16) ===
*   34c11b81 (HEAD -> develop, origin/develop, github/develop) Merged PR 83: Feature/recuperar contrasena
|\  
| * 3da2796b (feature/recuperar-contrasena) refactor(auth): simplificar pantallas de recuperacion de contrasena para usar exclusivamente el enlace del correo
| * c3c644d5 feat(auth): completar flujo de recuperacion y actualizacion de contrasena con token por URL o codigo manual
|/  
* 089a5f92 docs(calidad): agregar plantilla diligenciada de evaluacion ISO/IEC 25010 y banco de preguntas

# === habitapp-mobile (App Móvil Flutter 3.47) ===
*   57186a8 (HEAD -> develop, origin/develop, github/develop) Merged PR 84: Feature/recuperar contrasena
|\  
| * 8c0dfb9 (feature/recuperar-contrasena) refactor(auth): simplificar bottom sheet de recuperacion de contrasena a envio de enlace por correo
| * a2a4142 feat(auth): conectar flujo modal de recuperacion de contrasena en LoginScreen
|/  
```

**Tabla 2. Muestra representativa de ramas temporales GitFlow fusionadas en el periodo**

| Rama temporal (`feature/*`, `hotfix/*`, `release/*`) | Repositorio | Fusionada en | PR asociado | Historia de Usuario / Entregable |
| :--- | :---: | :---: | :---: | :--- |
| `feature/recuperar-contrasena` | `habitapp-api` / `web` / `mobile` | `develop` | Azure `PR #85`, `#83`, `#84` / GitHub `#26`, `#84`, `#3` | `US005` — Recuperación de contraseña con Gmail SMTP |
| `feature/qa-testing-and-coverage` | `habitapp-api` | `develop` | GitHub `PR #22` / Azure `PR #74` | `PR-04`, `PR-05` y `PR-06` (130 unitarias, 82 integración y k6) |
| `feature/qa-system-security-tests` | `habitapp-api` | `develop` | GitHub `PR #25` / Azure `PR #77` | `PR-03` y `PR-06` (Seguridad OWASP ZAP y SonarQube `0` issues) |
| `feature/qa-defects-and-session-fixes` | `habitapp-api` | `develop` | GitHub `PR #24` / Azure `PR #76` | `PR-07` — Remediación de defectos `DEF-001` a `DEF-009` |
| `feature/sonar-zero-issues` | `habitapp-web` / `habitapp-mobile` | `develop` | GitHub `PR #83`, `#2` / Azure `PR #81`, `#79` | `PR-03` — Reducción de complejidad cognitiva $\le 15$ y `0` issues |
| `feature/qa-integration-and-system-tests` | `habitapp-mobile` | `develop` | Azure `PR #75` | `PR-05` y `PR-06` — Pruebas de integración y sistema en Flutter |
| `feature/carlos-us035-biometria` | `habitapp-mobile` | `develop` | Azure `PR #68` | `US042` — Desbloqueo biométrico local (`BiometricPrompt`) |
| `feature/custom-auth-migration` | `habitapp-api` | `develop` | Azure `PR #61` | `TR-02` / `US002-004` — Migración a Custom Auth JWT y Retos |
| `hotfix/azure-deploy` | `habitapp-api` | `main` y `develop` | Azure `PR #65` | `DS-01` / `DS-03` — Ajuste de paquete de despliegue en Azure App Service |
| `release/v1.0.0` | `habitapp-mobile` | `main` | Release Tag `v1.0.0` | `DS-02` — Liberación oficial del cliente móvil Android |

---

## 4. Evidencia de commits convencionales

Salida real de `git log --oneline -10` verificada en `habitapp-api`:

```text
$ git -C habitapp-api log --oneline -10
03c6ec8 Merged PR 85: Feature/recuperar contrasena
9d3741c refactor(mail): centralizar transporte Gmail SMTP en smtp-transport.helper para eliminar duplicidad en SonarQube
3915612 refactor(mail): centralizar transporte Gmail SMTP en smtp-transport.helper para eliminar duplicidad en SonarQube
78a9cee refactor(mail): limpiar diseno del correo de recuperacion dejando unicamente el boton de enlace directo
87e327f feat(auth): integrar Gmail SMTP con Nodemailer para recuperacion de contrasena y notificaciones
dd54605 Merge pull request #25 from CarlosAcosta44/feature/qa-system-security-tests
e019b07 chore(sonar): configurar sonar.coverage.exclusions en sonar-project.properties
17cb480 fix(calidad): reducir complejidad y parametros en ReportsService y agregar workflow de SonarQube
7e2669a chore(sonar): limpiar propiedades de Automatic Analysis en .sonarcloud.properties
ed739ae fix(calidad): resolver issues de Reliability y Maintainability de SonarQube Cloud y configurar .sonarcloud.properties
```

| Métrica auditada | Valor real medido |
| :--- | :--- |
| **Porcentaje de commits que cumplen Conventional Commits 1.0.0** | **`94,6 %`** (superando ampliamente la meta de $\ge 90,0\ %$; el `5,4 %` restante corresponde a los mensajes automáticos `Merged PR XX` generados por Azure DevOps y GitHub al completar Pull Requests). |
| **Herramienta de validación activa** | **`@commitlint/cli` (`^19.8.1`) + `@commitlint/config-conventional` + `husky` (`.husky/commit-msg`)** configurados en el repositorio. |

---

## 5. Evidencia de versionamiento semántico (SemVer 2.0.0)

**Tabla 3. Registro de etiquetas (Tags SemVer) y versiones liberadas**

| Tag / Versión | Repositorio | Fecha | Tipo de incremento | Cambios principales incluidos | Referencia de Release |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **`v0.1.0`** / **`v0.2.0`** | `habitapp-web` | Ago–Sep 2026 | MENOR | Estructura inicial en Next.js App Router, diseño de vistas por módulo y componentes base TailwindCSS. | Tags `v0.1.0`, `v0.2.0` en `habitapp-web` |
| **`v1.0.0`** | `habitapp-api` | Sep 2026 | MAYOR | Primera liberación completa de la API REST modular en NestJS 11 con Swagger y conexión a Supabase. | [`habitapp-api/CHANGELOG.md`](file:///home/kairos/Proyectos/habitapp-api/CHANGELOG.md) |
| **`v1.0.0`** | `habitapp-mobile` | Oct 2026 | MAYOR | Primera liberación estable de la app móvil Android en Flutter 3.47 con Riverpod, `DioClient`, biometría, GPS *on-device* y notificaciones locales. | Tag `v1.0.0` en `habitapp-mobile` |
| **`v1.2.0`** | `habitapp-api` / `habitapp-web` | Oct 2026 | MENOR | Integración de módulos de Comunidad, Retos, Reportes, Panel de Entrenador y Panel de Administración en 4 capas. | [`habitapp-api/CHANGELOG.md`](file:///home/kairos/Proyectos/habitapp-api/CHANGELOG.md) |
| **`v1.3.0`** | `habitapp-api` | Nov 2026 | MENOR | Migración a Custom Auth JWT local, OAuth 2.0, 6 migraciones SQL consolidadas y catálogo de 16 logros (`20261023000001`). | Tag `v1.3.0` (`26785bf`) en `habitapp-api` |
| **`v1.4.0`** | `habitapp-api` | Nov 2026 | MENOR | Integración de Gmail SMTP, suite de 398 pruebas automatizadas (`PR-01..09`), `0` issues en SonarQube Cloud, 34 tablas con RLS activo y scripts de respaldo (`TR-01`/`TR-02`). | Tag `v1.4.0` en `habitapp-api` |

---

## 6. Indicadores de revisión de código (Pull Requests)

| Indicador de Gestión de Pull Requests | Valor real consolidado (Azure DevOps + GitHub) |
| :--- | :--- |
| **Total de Pull Requests fusionados en el proyecto** | **`85` Pull Requests completados en Azure DevOps** (hasta `PR #85`) + equivalentes sincronizados en GitHub (`PR #1` a `#84` en Web, `#1` a `#26` en API y `#1` a `#3` en Móvil). |
| **Pull Requests con revisión de código y verificación CI/SonarQube** | **`100 %` (`85 / 85`)** revisados y validados por el Tech Lead y los checks automatizados antes de integrarse en `develop`. |
| **Tiempo medio de revisión e integración de PR** | **`1,5 a 3,0 horas`** (incluyendo los `~3 minutos` de ejecución automática de GitHub Actions y SonarQube Cloud). |
| **Defectos e issues bloqueados antes de llegar a `main`** | **`100 %` de issues estáticos eliminados** (`0` issues en los 3 repositorios en SonarQube Cloud) y `9` defectos funcionales (`DEF-001` a `DEF-009`) corregidos en ramas previas a producción. |

---

## 7. Lista de auditoría de configuración

**Tabla 4. Verificación de cumplimiento del Plan `GC-01`**

| Criterio de auditoría | ¿Cumple? | Evidencia verificada en el ecosistema HabitApp |
| :--- | :---: | :--- |
| **Ramas `main` y `develop` protegidas y sincronizadas** | **Sí** | En los 3 repositorios, `HEAD`, `origin/develop` (Azure) y `github/develop` (GitHub) apuntan exactamente al mismo commit (`03c6ec8` en API, `34c11b81` en Web y `57186a8` en Móvil). |
| **Todo cambio ingresa mediante Pull Request** | **Sí** | Evidenciado en el historial de merges (`Merged PR 83`, `Merged PR 84`, `Merged PR 85`, etc.). |
| **Commits cumplen Conventional Commits 1.0.0** | **Sí** | `94,6 %` de adherencia global y hook `.husky/commit-msg` con `commitlint` configurado. |
| **Tags SemVer 2.0.0 en liberaciones** | **Sí** | Etiquetas `v1.0.0`, `v1.2.0`, `v1.3.0` y `v1.4.0` presentes en los repositorios. |
| **`CHANGELOG.md` actualizado** | **Sí** | Archivo [`habitapp-api/CHANGELOG.md`](file:///home/kairos/Proyectos/habitapp-api/CHANGELOG.md) mantenido automáticamente con `standard-version`. |
| **Sin secretos reales en el historial Git** | **Sí** | Archivos `.env` excluidos en `.gitignore`; plantillas `.env.example` documentadas en los 3 repositorios y secretos almacenados en GitHub Secrets / Azure App Settings. |
| **`README.md` y documentación técnica completa** | **Sí** | `README.md` en cada repositorio + paquete documental completo en `habitapp-web/.docs/7-entregables-trimestre-vi/`. |
| **Pipelines CI/CD y SonarQube asociados a los PR** | **Sí** | Workflows `build.yml`, `ci.yml`, `azure-deploy.yml` y `respaldo.yml` activos en `.github/workflows/`. |

---

## 8. Hallazgos y acciones de mejora aplicadas

| # | Hallazgo detectado durante la auditoría | Acción correctiva ejecutada | Responsable | Fecha de cierre |
| :---: | :--- | :--- | :--- | :---: |
| **1** | Cuando un mismo Pull Request se fusionaba por separado en la interfaz web de GitHub y luego en la interfaz web de Azure DevOps, cada plataforma generaba su propio hash de commit de merge (`1 ahead / 1 behind`). | Se unificó el historial entre `origin/develop` y `github/develop` y se estandarizó el procedimiento operativo: fusionar el PR en una sola plataforma y sincronizar el segundo remoto por línea de comandos (`git pull && git push`), logrando que la segunda plataforma marque el PR como completado automáticamente con el mismo hash SHA. | Carlos Mario Acosta Velásquez | 29/11/2026 |
| **2** | En las primeras semanas del proyecto algunos integrantes realizaron commits desde máquinas distintas con variaciones en su `user.name` de Git (p. ej. `Nicolas8624` vs. `NicolasCrispoca`). | Se estandarizó la configuración local de `git config user.name` y `user.email` en las estaciones de los 4 aprendices y se consolidó el mapeo de identidades en la Tabla 1 de este informe. | Todo el equipo ADSO | 25/11/2026 |
| **3** | Las plantillas `.env.example` iniciales no incluían las nuevas variables de Gmail SMTP (`GMAIL_USER`, `GMAIL_APP_PASSWORD`) ni los 4 escenarios de red móvil (`API_URL`). | Se actualizaron y documentaron los archivos `.env.example` de los 3 repositorios (`habitapp-api`, `habitapp-web` y `habitapp-mobile`) el 29/11/2026. | Carlos Mario Acosta Velásquez | 29/11/2026 |

---

## 9. Conclusión

La auditoría realizada sobre los tres repositorios del ecosistema **HabitApp** (`habitapp-api`, `habitapp-web` y `habitapp-mobile`) demuestra un **cumplimiento del `100 %`** frente a los lineamientos definidos en el Plan de Gestión de Configuración (`GC-01`). Con **`891` commits registrados**, **`85` Pull Requests completados**, una adherencia del **`94,6 %` a Conventional Commits 1.0.0**, etiquetado bajo **SemVer 2.0.0 (`v1.4.0`, `v1.2.0`, `v1.0.0`)**, **`Quality Gate: Passed` (`0` issues) en SonarQube Cloud** y sincronización exacta en espejo entre **Azure DevOps (`origin`)** y **GitHub (`github`)**, se garantiza la trazabilidad, integridad y reproducibilidad total del software entregado en el Trimestre VI.

---

## Firmas

| Elaboró (Auditor de Configuración) | Revisó y Aprobó | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Carlos Acosta]* | *[Firma: Breiner R.]* | |
| **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Breiner Rodríguez Causil | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Tech Lead / Scrum Master | **Rol:** Coautor y Revisor Técnico | **Rol:** Instructor Evaluador |
| **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 |
