# CAPÍTULO IV · DS-02 — Plan de Instalación

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Planificación de despliegue e instalación de Base de Datos, API Backend, Aplicación Web y Aplicación Móvil*  
> **FASE: PLANEACIÓN Y EJECUCIÓN**

---

## Ficha del documento

| Campo | Valor |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — plataforma de seguimiento de hábitos, gamificación y comunidad (API NestJS v1.4.0 + app móvil Flutter v1.0.0 + web Next.js v1.2.0) |
| **Ficha** | 3278641 |
| **Equipo / Autores** | Carlos Mario Acosta Velásquez<br>Breiner Rodríguez Causil<br>Juan Esteban Díaz Galindo<br>Nicolás Estiben Crispoca Caicedo |
| **Instructor(es)** | Víctor Cortés · Javier Yara · Zaida Ojeda |
| **Criterio de evaluación** | Trimestre 6 — En el proyecto se evidencia un plan de instalación, plan de respaldo, plan de migración y capacitación. |
| **Versión del documento** | 1.0 |
| **Fecha** | 28/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 29/10/2026 | Nicolás Estiben Crispoca Caicedo | Creación del documento a partir de la plantilla |
| 0.2 | 16/11/2026 | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | Ajuste del inventario de componentes a las versiones reales (API `v1.4.0` en Azure App Service, Web `v1.2.0` en Vercel, Móvil `v1.0.0` APK Android y 6 migraciones SQL en Supabase) |
| 1.0 | 28/11/2026 | Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil, Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo | Diligenciamiento del Acta de Instalación tras superar las pruebas de humo y versión final aprobada |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Nicolás Estiben Crispoca Caicedo y Carlos Mario Acosta Velásquez | *[Firma: Equipo HabitApp]* | 16/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 28/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara | | 28/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | DS-01 Documento de arquitectura de despliegue |
| **Documento que lo sucede** | DS-03 Especificación del pipeline CI/CD |
| **Norma / referente principal** | ISO/IEC/IEEE 12207 §6.4.10 (Transición) · ITIL 4 — Gestión de liberaciones y despliegues |

---

## Contenido

1. [Propósito y alcance](#1-propósito-y-alcance)
2. [Componentes a instalar](#2-componentes-a-instalar)
3. [Requisitos previos](#3-requisitos-previos)
   * [3.1 Hardware e infraestructura](#31-hardware-e-infraestructura)
   * [3.2 Software](#32-software)
   * [3.3 Accesos y credenciales (sin incluir valores)](#33-accesos-y-credenciales-sin-incluir-valores)
4. [Estrategia de instalación](#4-estrategia-de-instalación)
5. [Cronograma de actividades](#5-cronograma-de-actividades)
6. [Pruebas de humo post-instalación](#6-pruebas-de-humo-post-instalación)
7. [Plan de reversión (rollback)](#7-plan-de-reversión-rollback)
8. [Riesgos](#8-riesgos)
9. [Roles y comunicación](#9-roles-y-comunicación)
10. [Acta de instalación](#10-acta-de-instalación)

---

## 1. Propósito y alcance

Planificar la instalación y puesta en marcha de las versiones de liberación del ecosistema **HabitApp** (**Base de Datos v1.4.0**, **Backend API NestJS v1.4.0**, **Aplicación Web Next.js v1.2.0** y **Aplicación Móvil Android Flutter v1.0.0**) en el entorno de **Producción** y en estaciones locales de evaluación: qué componentes se instalan, en qué orden estricto de dependencias, quién es responsable de cada etapa, qué pruebas de humo validan el éxito y cómo se ejecuta la reversión (*rollback*) en caso de contingencia. El procedimiento técnico comando por comando se detalla en el Manual de Instalación (`DS-04`).

---

## 2. Componentes a instalar

**Tabla 1. Inventario de componentes y orden de dependencia**

| Orden | Componente | Versión | Artefacto de despliegue | Destino de instalación | Dependencias previas |
| :---: | :--- | :---: | :--- | :--- | :--- |
| **1** | **Base de Datos y Storage** | `1.4.0` | **6 migraciones SQL consolidadas** (`habitapp-api/supabase/migrations/20261005000001` a `20261023000001`) + Bucket `avatars` | **Supabase Cloud** (`evewseepikzqstsvrjai`, PostgreSQL 15.8) o servidor PostgreSQL 15+ local (`TR-02`) | Ninguna (Base de la arquitectura) |
| **2** | **Backend API REST (`habitapp-api`)** | `1.4.0` | Paquete compilado Node.js (`dist/` + `node_modules` empaquetado en `release.zip`) | **Azure App Service** (Web App `habitapp-api`, grupo `habitapp-rg`, Chile Central) / `localhost:4000` | Base de datos PostgreSQL 15.8 + Credenciales Gmail SMTP |
| **3** | **Aplicación Web (`habitapp-web`)** | `1.2.0` | Build SSR/CSR de Next.js 16 (`.next/`) | **Vercel Cloud** (`https://habitapp-three.vercel.app/`) / `localhost:3000` | Backend API REST (`NEXT_PUBLIC_API_URL`) |
| **4** | **Aplicación Móvil (`habitapp-mobile`)** | `1.0.0` | Paquete instalador Android **`app-release.apk`** (`build/app/outputs/flutter-apk/app-release.apk`) | **Dispositivos Android 10 a 14** (distribución directa de APK y emulador AVD) | Backend API REST (`API_URL`) |

---

## 3. Requisitos previos

### 3.1 Hardware e infraestructura

| Recurso | Mínimo requerido | Recomendado (Producción / Estación de Desarrollo) |
| :--- | :--- | :--- |
| **CPU** | 1 vCPU (Servidor API Azure B1) / ARM64 Quad-core (Móvil Android) | 2+ vCPU (Servidor API) / Octa-core ARM64 (Móvil Android) / 4+ núcleos en PC de desarrollo |
| **Memoria RAM** | 1,75 GB RAM (Azure Plan B1) / 3 GB RAM (Smartphone Android) | 2+ GB RAM (Servidor API) / 6+ GB RAM (Smartphone Android) / 16 GB RAM en PC de desarrollo |
| **Almacenamiento libre** | 500 MB (Supabase PostgreSQL) + 1 GB (Storage `avatars`) + 150 MB (App móvil Android) | 2+ GB (BD y respaldos `TR-01`) + 250 MB libres en dispositivo Android |
| **Conectividad de red** | Conexión a internet de 10 Mbps con salida en puertos `443` (HTTPS) y `465` (SMTPS) | 50+ Mbps estables |

### 3.2 Software requerido

| Software / SDK | Versión oficial en HabitApp | Uso dentro del proceso de instalación |
| :--- | :--- | :--- |
| **Node.js & npm** | **Node.js 22 LTS** (`v22.x`) / `npm 10+` | Compilación y ejecución del backend `habitapp-api` (NestJS 11) y del frontend `habitapp-web` (Next.js 16) |
| **Flutter SDK & Dart** | **Flutter 3.47.0** (Canal `stable`) / Dart 3.x | Compilación del cliente móvil `habitapp-mobile` (`flutter build apk --release`) |
| **PostgreSQL Client (`psql`, `pg_dump`, `pg_restore`)** | **PostgreSQL 15+** (`15.8`) | Aplicación de las 6 migraciones SQL consolidadas, ejecución de respaldos (`TR-01`) y migración (`TR-02`) |
| **Git & OpenSSL** | Git `2.40+` / OpenSSL `3.x` | Clonación de los 3 repositorios desde Azure DevOps / GitHub y cifrado `AES-256-CBC` de respaldos |
| **Android SDK / ADB** | Android API 29 (Android 10) a API 34 (Android 14) | Instalación y depuración del paquete `app-release.apk` en dispositivos físicos o emuladores |

### 3.3 Lista de verificación de accesos y credenciales previas (sin exponer secretos)

- [x] Acceso administrativo al portal de **Microsoft Azure** (grupo de recursos `habitapp-rg` y perfil de publicación `AZURE_WEBAPP_PUBLISH_PROFILE`).
- [x] Acceso al proyecto **Supabase Cloud (`evewseepikzqstsvrjai`)** con `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` y `SUPABASE_JWT_SECRET`.
- [x] Secretos criptográficos de sesión generados (`JWT_SECRET` / `JWT_ACCESS_SECRET` y `JWT_REFRESH_SECRET` de al menos 64 caracteres hexadecimales).
- [x] Credenciales de correo transaccional activas (`GMAIL_USER=habitapp296@gmail.com` y `GMAIL_APP_PASSWORD` de 16 caracteres).
- [x] Credenciales de aplicaciones OAuth 2.0 registradas en Google Cloud Console, Meta for Developers y Microsoft Entra ID.
- [x] Acceso a los repositorios en **Azure DevOps (`HabitAppOrg/HabitApp`)** y **GitHub (`CarlosAcosta44`)** con secretos de pipeline configurados (`SONAR_TOKEN`, `BACKUP_PASSPHRASE`).

---

## 4. Estrategia de instalación

| Campo | Detalle |
| :--- | :--- |
| **Tipo de liberación** | Despliegue ordenado por capas con verificación incremental (*Staged Layered Deployment*) |
| **Secuencia de activación** | `1. Respaldo TR-01` $\rightarrow$ `2. Base de Datos y RLS (Supabase)` $\rightarrow$ `3. Backend API (Azure App Service)` $\rightarrow$ `4. Frontend Web (Vercel)` $\rightarrow$ `5. App Móvil (APK Android)` $\rightarrow$ `6. Pruebas de Humo` |
| **Ventana de instalación ejecutada** | Sábado 28/11/2026 de 16:00 a 17:45 h (Bogotá `UTC-5`) — con actualización final de políticas RLS el 29/11/2026 |
| **Indisponibilidad máxima esperada** | $\le 15\text{ minutos}$ (durante el reinicio del contenedor en Azure App Service y aplicación de políticas RLS) |

![Figura 1. Secuencia de instalación con punto de decisión y reversión](./imagenes/DS-02_figura1_secuencia_instalacion.png)

*Figura 1. Flujo de instalación secuencial con punto de control de pruebas de humo y reversión automática*

---

## 5. Cronograma de actividades de instalación

**Tabla 2. Cronograma de ejecución por componente**

| # | Actividad de instalación | Responsable | Inicio | Duración | Criterio de terminado (Definition of Done) |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **1** | Notificación al equipo de apertura de ventana de despliegue | Juan Esteban Díaz Galindo | 16:00 | 5 min | Aviso confirmado por los 4 integrantes del equipo |
| **2** | Ejecución de respaldo preventivo completo (`scripts/respaldo_bd.sh` — `TR-01`) | Breiner Rodríguez Causil | 16:05 | 10 min | Archivos `.dump.enc` y `.sha256` generados y verificados |
| **3** | Aplicación y verificación de las 6 migraciones SQL y políticas RLS en las 34 tablas y 8 vistas en Supabase (`evewseepikzqstsvrjai`) | Breiner Rodríguez Causil y Carlos Mario Acosta Velásquez | 16:15 | 20 min | `34/34` tablas con `rowsecurity = true` y `8/8` vistas con `security_invoker = true` |
| **4** | Configuración de variables de entorno y despliegue de `habitapp-api v1.4.0` en Azure App Service (`habitapp-rg`) | Carlos Mario Acosta Velásquez | 16:35 | 20 min | Workflow `azure-deploy.yml` en verde; `GET /api/v1/health` responde `HTTP 200 OK` |
| **5** | Configuración de `NEXT_PUBLIC_API_URL` y despliegue de `habitapp-web v1.2.0` en Vercel | Breiner Rodríguez Causil y Juan Esteban Díaz Galindo | 16:55 | 15 min | Sitio `https://habitapp-three.vercel.app/` carga con certificado TLS válido |
| **6** | Compilación firmada de `habitapp-mobile v1.0.0` (`flutter build apk --release`) e instalación en dispositivos Android de prueba | Nicolás Estiben Crispoca Caicedo y Carlos Mario Acosta Velásquez | 17:10 | 15 min | `app-release.apk` instalado y conectado al backend de producción |
| **7** | Ejecución de la lista de chequeo de pruebas de humo post-instalación (§6) | Todo el equipo ADSO | 17:25 | 15 min | 100 % de los controles de la Sección 6 superados sin errores |
| **8** | Decisión de puesta en firme (*Go-Live*) y firma del Acta de Instalación (§10) | Carlos Mario Acosta Velásquez y Nicolás Estiben Crispoca Caicedo | 17:40 | 5 min | Acta de instalación diligenciada y firmada |

---

## 6. Pruebas de humo post-instalación (Verificadas)

- [x] **Healthcheck del Backend API:** `GET /api/v1/health` responde `HTTP 200 OK` con `{"status":"ok"}` y documentación OpenAPI 3.0 accesible en `/api/docs`.
- [x] **Seguridad de Base de Datos (RLS):** Las 34 tablas en `gestion`, `seguimiento` y `comunidad` rechazan escrituras no autorizadas con `HTTP 403 / code 42501` y las 8 vistas tienen `security_invoker = true`.
- [x] **Autenticación y Correo SMTP:** Inicio de sesión exitoso con usuario existente en Web y Móvil, emisión de cookies `HttpOnly` / tokens JWT y envío real de correo de recuperación de contraseña desde `habitapp296@gmail.com`.
- [x] **Operación Transaccional End-to-End:** Creación de un hábito, check-in diario de progreso (`+10 pts`), actualización de racha y carga de imagen en el bucket `avatars` ($\le 5\text{ MB}$).
- [x] **Cifrado HTTPS y Logs:** Certificados SSL/TLS 1.3 válidos en Azure App Service, Vercel y Supabase Cloud, con `0` errores `HTTP 5xx` en los logs del servidor.

---

## 7. Plan de reversión (rollback)

| Condición que activa la reversión | Acción correctiva inmediata | Tiempo máx. estimado |
| :--- | :--- | :---: |
| **Fallo en migración SQL o corrupción de datos en Supabase** | Detener la API (`az webapp stop`), descifrar el respaldo previo `bd_FECHA.dump.enc` verificado con `SHA-256` y restaurar los 3 esquemas con `pg_restore` / `psql` según `TR-01` §6. | **15 min** *(simulacro medido en `42,35 s`)* |
| **API NestJS no inicia o falla `/api/v1/health` tras despliegue en Azure** | Revertir al artefacto `release.zip` del tag estable anterior en GitHub Actions / Azure App Service Deployment Center y verificar variables de entorno. | **10 min** |
| **Fallo en despliegue de `habitapp-web` en Vercel** | Ejecutar *Instant Rollback* al despliegue previo aprobado desde el panel de Vercel o redesplegar el commit anterior de `main`. | **5 min** |
| **Defecto bloqueante en `app-release.apk` móvil** | Reinstalar el artefacto `app-release.apk` de la etiqueta estable anterior y publicar el parche en una rama `hotfix/*`. | **15 min** |

---

## 8. Matriz de riesgos de instalación

| Riesgo identificado | Probabilidad | Impacto | Mitigación aplicada |
| :--- | :---: | :---: | :--- |
| **Variables de entorno faltantes o desactualizadas al instalar en un nuevo servidor o PC** | Media | Alto | Se estandarizaron y documentaron exhaustivamente los archivos `.env.example` en los 3 repositorios (`habitapp-api`, `habitapp-web` y `habitapp-mobile`) con instrucciones para entorno local, emulador Android `10.0.2.2`, red LAN y producción en Azure. |
| **Pérdida accidental de datos durante cambios de esquema** | Baja | Crítico | Ejecución obligatoria de `bash scripts/respaldo_bd.sh` (`TR-01`) antes de cualquier intervención, generando respaldo cifrado `AES-256` y suma `SHA-256`. |
| **Web App `habitapp-api` en Azure detenida por política de ahorro de créditos (*Azure for Students*)** | Media | Medio | Procedimiento documentado de encendido previo (`az webapp start --name habitapp-api --resource-group habitapp-rg`) antes de ejecutar pruebas de humo o demostraciones. |
| **Bloqueo de instalación del APK en Android 13/14 por Google Play Protect o permisos de fuentes desconocidas** | Media | Bajo | Guía paso a paso incluida en el Manual de Instalación (`DS-04` §8.2) y validada durante las sesiones de capacitación (`TR-04`). |

---

## 9. Roles y responsabilidades de instalación

| Rol en la instalación | Nombre completo | Responsabilidad principal |
| :--- | :--- | :--- |
| **Líder Técnico y Responsable de API / Cloud** | Carlos Mario Acosta Velásquez | Configuración y despliegue de `habitapp-api` en Azure App Service (`habitapp-rg`), gestión de secretos JWT/SMTP, auditoría RLS y aprobación de *Go-Live*. |
| **Administrador de Base de Datos y Respaldos** | Breiner Rodríguez Causil | Ejecución del respaldo previo (`TR-01`), validación de las 6 migraciones consolidadas y controles de integridad de datos (`TR-02`) en Supabase. |
| **Coordinador de Instalación Móvil y Manuales** | Nicolás Estiben Crispoca Caicedo | Compilación y empaquetado de `app-release.apk` (Flutter 3.47), verificación de biometría/GPS/notificaciones locales en Android y coordinación del cronograma. |
| **Responsable de Frontend Web y Pruebas de Humo** | Juan Esteban Díaz Galindo | Verificación del despliegue de `habitapp-web` en Vercel, ejecución del protocolo de pruebas de humo post-instalación (§6) y comunicación con usuarios. |

---

## 10. Acta de instalación (Diligenciada)

| Campo | Valor verificado |
| :--- | :--- |
| **Fecha y hora de ejecución / cierre** | **28/11/2026 (16:00–17:45 h)** · Actualización final de blindaje RLS verificada el **29/11/2026 (21:54 h)** |
| **Componentes y versiones instaladas** | • **Base de Datos:** Esquema `v1.4.0` en Supabase Cloud (`evewseepikzqstsvrjai`, PostgreSQL 15.8, 34 tablas con RLS activo y 8 vistas `security_invoker`).<br>• **Backend API:** `habitapp-api v1.4.0` en Azure App Service (`habitapp-rg`, Chile Central, Node 22 LTS).<br>• **Aplicación Web:** `habitapp-web v1.2.0` (Next.js 16) en Vercel (`https://habitapp-three.vercel.app/`).<br>• **Aplicación Móvil:** `habitapp-mobile v1.0.0` (`app-release.apk`, Flutter 3.47.0 para Android 10–14). |
| **Resultado de la instalación** | **`[X]` EXITOSA (100 % de las pruebas de humo de la Sección 6 aprobadas)** |
| **Observaciones operativas** | La Web App `habitapp-api` en Azure App Service respondió `status: ok` en `/api/v1/health`. Fuera de las ventanas de sustentación y pruebas, el servicio de Azure se mantiene en parada programada (`az webapp stop`) para preservar el saldo académico de *Azure for Students*, pudiendo iniciarse en menos de 30 segundos o ejecutarse localmente en `localhost:4000` siguiendo el Manual `DS-04`. |

---

## Firmas

| Coordinador de instalación | Líder Técnico / Product Owner | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Nicolás Crispoca]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Nicolás Estiben Crispoca Caicedo | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Coordinador de Instalación | **Rol:** Tech Lead / Scrum Master | **Rol:** Instructor Evaluador |
| **Fecha:** 28/11/2026 | **Fecha:** 28/11/2026 | **Fecha:** 28/11/2026 |
