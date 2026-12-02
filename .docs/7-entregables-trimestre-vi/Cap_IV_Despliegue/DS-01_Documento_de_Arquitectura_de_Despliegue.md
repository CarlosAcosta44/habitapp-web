# CAPÍTULO IV · DS-01 — Documento de Arquitectura de Despliegue

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Diagrama de despliegue UML 2.5 y diagrama de arquitectura en la nube*  
> **FASE: PLANEACIÓN Y VERIFICACIÓN DE DESPLIEGUE**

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
| 0.1 | 29/10/2026 | Nicolás Estiben Crispoca Caicedo | Creación del documento a partir de la plantilla |
| 0.2 | 15/11/2026 | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | Alineación del diagrama de despliegue UML 2.5 con el despliegue real en Azure App Service (`habitapp-rg`), Vercel, Supabase Cloud (`evewseepikzqstsvrjai`), Gmail SMTP y Android |
| 1.0 | 28/11/2026 | Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil, Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo | Consolidación de ADRs (`ADR-01` a `ADR-06`), verificación de las 34 tablas con RLS activo y versión final aprobada |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Nicolás Estiben Crispoca Caicedo y Carlos Mario Acosta Velásquez | *[Firma: Equipo HabitApp]* | 15/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 28/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara | | 28/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | PR-09 Informe de cierre de pruebas |
| **Documento que lo sucede** | DS-02 Plan de instalación |
| **Norma / referente principal** | OMG UML 2.5.1 (Deployment Diagrams) · ISO/IEC/IEEE 42010 · Modelo C4 |

---

## Contenido

1. [Propósito](#1-propósito)
2. [Vista general de la solución](#2-vista-general-de-la-solución)
3. [Diagrama de despliegue UML](#3-diagrama-de-despliegue-uml)
   * [3.1 Descripción de nodos](#31-descripción-de-nodos)
   * [3.2 Rutas de comunicación](#32-rutas-de-comunicación)
4. [Diagrama de arquitectura en la nube](#4-diagrama-de-arquitectura-en-la-nube)
5. [Entornos](#5-entornos)
6. [Decisiones de arquitectura (ADR)](#6-decisiones-de-arquitectura-adr)
7. [Requisitos no funcionales de infraestructura](#7-requisitos-no-funcionales-de-infraestructura)
8. [Verificación: diseño vs. despliegue real](#8-verificación-diseño-vs-despliegue-real)

---

## 1. Propósito

Describir la topología física y lógica sobre la que se despliega el ecosistema **HabitApp**: nodos de cliente y servidor, entornos de ejecución, artefactos compilados, protocolos de comunicación cifrada y entornos operativos (Desarrollo, QA / Staging y Producción). Este diseño constituye la línea base oficial contra la cual se verifican el Plan de Instalación (`DS-02`), el Pipeline CI/CD (`DS-03`), el Manual de Instalación (`DS-04`) y los Planes de Respaldo y Migración (`TR-01` y `TR-02`).

---

## 2. Vista general de la solución

| Aspecto | Descripción real en HabitApp |
| :--- | :--- |
| **Estilo arquitectónico** | **Arquitectura Cliente-Servidor Desacoplada Centrada en API REST (`/api/v1`)** con **Clean Architecture** en 4 capas en el cliente web (`UI → Server Actions → Services → Repositories → apiClient`), arquitectura modular en 3 capas en el backend NestJS (`Controller → Service → Repository → SupabaseService`) y arquitectura *Feature-First* con Riverpod en el cliente móvil Flutter. |
| **Modelo de despliegue** | **Nube Híbrida Multi-Proveedor (PaaS + DBaaS)** + **Cliente Móvil Nativo Android (`APK`)**. |
| **Proveedores de nube e integraciones** | • **Microsoft Azure App Service** (Backend `habitapp-api`, grupo de recursos `habitapp-rg`, región `Chile Central`).<br>• **Vercel Edge Cloud** (Frontend Web `habitapp-web` en Next.js 16 App Router).<br>• **Supabase Cloud** (Base de datos PostgreSQL 15.8 `evewseepikzqstsvrjai` con 34 tablas RLS + Supabase Storage bucket `avatars`, región `São Paulo sa-east-1`).<br>• **Google Gmail SMTP (`smtp.gmail.com:465`)** y **Proveedores OAuth 2.0** (Google, Facebook, Microsoft).<br>• **GitHub Actions + Azure DevOps + SonarQube Cloud + Azure Blob Storage** (CI/CD, análisis estático y respaldos cifrados `TR-01`). |

---

## 3. Diagrama de despliegue UML 2.5

![Figura 1. Diagrama de despliegue UML del sistema](./imagenes/DS-01_figura1_diagrama_despliegue_uml.png)

*Figura 1. Diagrama de despliegue UML 2.5 del ecosistema HabitApp*

### Código Fuente PlantUML / StarUML Oficial (100 % fiel a la infraestructura real desplegada)

> Puedes usar el siguiente bloque de código en PlantUML / Draw.io (Insert → Advanced → PlantUML) o como guía exacta de nodos y estereotipos en StarUML para regenerar la imagen `DS-01_figura1_diagrama_despliegue_uml.png`:

```plantuml
@startuml
title Diagrama de Despliegue UML 2.5 — Ecosistema HabitApp (Ficha SENA 3278641)
skinparam nodeStyle uml2
skinparam componentStyle uml2
skinparam backgroundColor #FFFFFF
skinparam defaultFontName "Segoe UI"
skinparam defaultFontSize 12

node "Dispositivo Móvil Android (Android 10-14)" as MobileDevice <<device>> {
  node "Android Runtime (ART) + Hardware Local\n(BiometricPrompt · GPS Geolocator · Local Notifications)" as MobileEnv <<executionEnvironment>> {
    artifact "app-release.apk\n(habitapp-mobile v1.0.0 · Flutter 3.47 / Riverpod)" as ApkArtifact <<artifact>>
  }
}

node "PC / Laptop del Usuario" as PcDevice <<device>> {
  node "Navegador Web (Chrome / Edge / Firefox / Safari)" as BrowserEnv <<executionEnvironment>> {
    artifact "Cliente Web SSR / CSR\n(React 19 · HttpOnly Session Cookies)" as BrowserClient <<artifact>>
  }
}

node "Internet / Red Pública (TLS 1.2 / 1.3)" as Internet <<executionEnvironment>>

node "Servidor Web Frontend — Vercel Cloud" as VercelNode <<device>> {
  node "Next.js 16 Runtime (App Router · Node.js 22)" as NextEnv <<executionEnvironment>> {
    artifact "habitapp-web v1.2.0\n(Server Actions · Middleware · apiClient)" as WebArtifact <<artifact>>
  }
}

node "Servidor de Aplicación — Azure App Service\n(Grupo: habitapp-rg · Plan B1 Linux · Chile Central)" as AzureNode <<device>> {
  node "Runtime Node.js 22 LTS (NestJS 11 · Puerto 4000)" as NestEnv <<executionEnvironment>> {
    artifact "habitapp-api v1.4.0\n(REST API /api/v1 · Swagger /api/docs · Custom JWT)" as ApiArtifact <<artifact>>
  }
}

node "Servidor de Base de Datos y Storage — Supabase Cloud\n(Ref: evewseepikzqstsvrjai · AWS sa-east-1 São Paulo)" as SupabaseNode <<device>> {
  node "PostgreSQL 15.8 Engine (34 Tablas con RLS + 8 Vistas security_invoker)" as PgEnv <<executionEnvironment>> {
    artifact "Esquemas: gestion (11) · seguimiento (10) · comunidad (13)\n(6 Migraciones Consolidadas v1.4.0)" as DbArtifact <<artifact>>
  }
  node "Supabase Storage S3 Engine" as StorageEnv <<executionEnvironment>> {
    artifact "Bucket: avatars\n(Fotos de perfil e imágenes de comunidad)" as BucketArtifact <<artifact>>
  }
}

node "Servidor de Respaldo y CI/CD — GitHub Actions + Azure Blob Storage" as BackupNode <<device>> {
  node "Ubuntu Runner (postgresql-client · openssl AES-256 · sha256sum)" as BackupEnv <<executionEnvironment>> {
    artifact "scripts/respaldo_bd.sh\nscripts/respaldo_datos_api.mjs\nscripts/respaldo_storage.mjs" as BackupArtifact <<artifact>>
    note bottom of BackupArtifact
      Política TR-01 (Regla 3-2-1):
      - Frecuencia: Diaria (02:00 UTC-5) y Semanal
      - Retención: 7 días (diario) / 30 días (semanal)
      - Cifrado: AES-256-CBC (PBKDF2) + Hash SHA-256
      - Destino: GitHub Artifacts & Azure Blob (respaldos)
    end note
  }
}

node "Servicios Externos de Identidad y Correo" as ExternalNode <<external>> {
  artifact "Gmail SMTP (smtp.gmail.com:465 TLS)\nNodemailer — habitapp296@gmail.com" as SmtpExt <<artifact>>
  artifact "Proveedores OAuth 2.0\n(Google · Facebook · Microsoft Entra ID)" as OauthExt <<artifact>>
}

' Relaciones de comunicación reales
ApkArtifact --> Internet : "HTTPS / TLS 1.3 (Puerto 443)\nJSON + JWT Bearer (DioClient)"
BrowserClient --> Internet : "HTTPS / TLS 1.3 (Puerto 443)"
Internet --> WebArtifact : "HTTPS / Puerto 443\n(habitapp-three.vercel.app)"
WebArtifact --> ApiArtifact : "HTTPS / Puerto 443 (/api/v1/*)\nJSON + JWT Bearer (Server Actions / apiClient)"
Internet --> ApiArtifact : "HTTPS / Puerto 443 (/api/v1/*)\n(habitapp-api...chilecentral-01.azurewebsites.net)"
ApiArtifact --> DbArtifact : "HTTPS PostgREST / TLS (Puerto 443)\nAutenticación: SUPABASE_SERVICE_ROLE_KEY"
ApiArtifact --> BucketArtifact : "HTTPS Storage API / TLS (Puerto 443)\nSubida y lectura de imágenes (<= 5 MB)"
ApiArtifact ..> SmtpExt : "SMTPS / TLS (Puerto 465)\nRecuperación de contraseña y notificaciones"
ApiArtifact ..> OauthExt : "HTTPS / OAuth 2.0 (Puerto 443)\nValidación de tokens sociales"
BackupArtifact <--> DbArtifact : "Respaldo pg_dump / REST (TLS :5432 / :443)"
BackupArtifact <--> BucketArtifact : "Descarga recursiva bucket avatars (TLS :443)"
@enduml
```

### 3.1 Descripción de nodos

**Tabla 1. Especificación técnica de los nodos de despliegue**

| Nodo | Estereotipo | Especificación (SO, CPU, RAM, almacenamiento, región) | Entorno de ejecución | Artefactos desplegados |
| :--- | :---: | :--- | :--- | :--- |
| **Servidor de Aplicación (`habitapp-api`)** | `«device»` | **Azure App Service** · Grupo `habitapp-rg` · Plan `ASP-habitapprg-add8 (B1: 1)` · Linux Ubuntu · 1 vCPU · 1,75 GB RAM · 10 GB SSD · Región `Chile Central` | Runtime **Node.js 22 LTS** (NestJS 11 · Puerto interno `4000`, expuesto en `443`) | `release.zip` (`habitapp-api v1.4.0`: módulos `auth`, `users`, `habits`, `community`, `coach`, `admin`, `reports`, `notifications` y Swagger en `/api/docs`) |
| **Servidor de Base de Datos y Storage (`Supabase Cloud`)** | `«device»` | **Supabase Managed Cloud** · Proyecto `evewseepikzqstsvrjai` · Plan Free · ARM64 shared CPU · 1 GB RAM · 500 MB SSD BD + 1 GB Storage · Región `AWS sa-east-1 (São Paulo)` | **PostgreSQL 15.8** + PostgREST + Supabase Storage S3 | • **Base de datos (`v1.4.0`):** 3 esquemas (`gestion`, `seguimiento`, `comunidad`), **34 tablas con RLS activo**, **8 vistas con `security_invoker = true`**, 19 índices, 17 funciones y 3 triggers (`2.513 filas`).<br>• **Bucket `avatars`:** 21 archivos (`9,5 MB`). |
| **Servidor Web Frontend (`habitapp-web`)** | `«device»` | **Vercel Edge Network** (`https://habitapp-three.vercel.app/`) · Serverless Functions Node.js 22 · CDN Global | **Next.js 16 Runtime** (App Router + Turbopack + React 19 SSR/CSR) | Build `.next/` (`habitapp-web v1.2.0`: Server Actions, Middleware de protección por rol y cliente HTTP `apiClient`) |
| **Dispositivo Móvil del Usuario** | `«device»` | Smartphone **Android 10 (API 29) a Android 14 (API 34)** · ARM64 · $\ge 3\text{ GB}$ RAM · Sensor de huella/rostro y GPS | **Android Runtime (ART)** + Keystore + `BiometricPrompt` + `AlarmManager` | `app-release.apk` (`habitapp-mobile v1.0.0` compilado con **Flutter 3.47.0 / Dart 3.x** y Riverpod) |
| **PC / Laptop del Usuario** | `«device»` | Windows / Linux / macOS · $\ge 4\text{ GB}$ RAM · Resolución desde `360×800 px` hasta `1920×1080 px` | Navegador web moderno (Chrome 120+, Edge 120+, Firefox 120+, Safari 17+) | Interfaz Web SSR/CSR (`habitapp-web`) con cookies de sesión `HttpOnly; Secure; SameSite=Lax` |
| **Servidor de Respaldo y CI/CD** | `«device»` | **GitHub Actions (`ubuntu-latest`)** + **Azure Blob Storage (`respaldos`)** · 2 vCPU · 7 GB RAM | Bash + Node.js 22 + `postgresql-client` (`pg_dump`/`pg_restore`) + `openssl` | `scripts/respaldo_bd.sh`, `scripts/respaldo_datos_api.mjs`, `scripts/respaldo_storage.mjs` y `.github/workflows/respaldo.yml` (`TR-01`) |
| **Servicios Externos (SMTP y OAuth 2.0)** | `«external»` | Infraestructura gestionada de Google Cloud, Meta y Microsoft Azure Entra ID | Servidores `smtp.gmail.com` y endpoints OAuth 2.0 | Cuenta transaccional `habitapp296@gmail.com` (`Nodemailer`) y clientes OAuth 2.0 |

### 3.2 Rutas de comunicación

**Tabla 2. Matriz de comunicaciones, protocolos y seguridad en tránsito**

|Nodo Origen | Nodo Destino | Protocolo / Puerto | Cifrado | Mecanismo de Autenticación |
| :--- | :--- | :---: | :---: | :--- |
| **Navegador del Usuario (PC/Móvil)** | **Servidor Web (`Vercel` — `habitapp-web`)** | `HTTPS / 443` | `TLS 1.3` | Cookies `HttpOnly; Secure; SameSite=Lax` (`access_token`, `refresh_token`) validadas en `src/middleware.ts` |
| **Servidor Web (`habitapp-web` Next.js)** | **API Backend (`Azure App Service` — `habitapp-api`)** | `HTTPS / 443` (`/api/v1/*`) | `TLS 1.2 / 1.3` | Encabezado `Authorization: Bearer <JWT>` firmado con `HS256` + CORS restringido a `FRONTEND_URL` |
| **App Móvil Android (`habitapp-mobile` Flutter)** | **API Backend (`Azure App Service` — `habitapp-api`)** | `HTTPS / 443` (`/api/v1/*`) | `TLS 1.2 / 1.3` | `Authorization: Bearer <JWT>` inyectado por `AuthInterceptor` (`DioClient`) desde `FlutterSecureStorage` |
| **API Backend (`habitapp-api` NestJS)** | **Base de Datos y Storage (`Supabase Cloud`)** | `HTTPS / 443` (PostgREST & Storage API) | `TLS 1.3` | Clave privada `SUPABASE_SERVICE_ROLE_KEY` (rol de servidor `service_role` con `BYPASSRLS`; las 34 tablas tienen RLS activo contra accesos directos) |
| **API Backend (`habitapp-api` NestJS)** | **Servidor de Correo (`Gmail SMTP`)** | `SMTPS / 465` (`smtp.gmail.com`) | `TLS / SSL` | Credenciales `GMAIL_USER` (`habitapp296@gmail.com`) + `GMAIL_APP_PASSWORD` (Contraseña de aplicación de 16 caracteres) |
| **API Backend (`habitapp-api` NestJS)** | **Proveedores OAuth 2.0 (Google / Facebook / Microsoft)** | `HTTPS / 443` | `TLS 1.3` | `GOOGLE_CLIENT_ID/SECRET`, `FACEBOOK_APP_ID/SECRET`, `MICROSOFT_CLIENT_ID/SECRET` |
| **Runner de Respaldo (`GitHub Actions` / `TR-01`)** | **Supabase Cloud & Azure Blob Storage** | `TCP/TLS :5432/:6543` y `HTTPS :443` | `TLS 1.3` + **`AES-256-CBC`** en reposo | `SUPABASE_DB_URL` / `SUPABASE_SERVICE_ROLE_KEY`, `BACKUP_PASSPHRASE` y `AZ_STORAGE_KEY` |

---

## 4. Diagrama de arquitectura en la nube

![Figura 2. Diagrama de arquitectura en la nube — Proyecto HabitApp](./imagenes/DS-01_figura2_diagrama_arquitectura_nube.png)

*Figura 2. Diagrama de arquitectura en la nube — Proyecto HabitApp*

**Tabla 3. Inventario de servicios cloud y costos operativos**

| Servicio lógico | Proveedor y Servicio Cloud | Plan / SKU contratado | Costo mensual |
| :--- | :--- | :--- | :---: |
| **Cómputo del Backend API (`habitapp-api`)** | **Microsoft Azure App Service** (Grupo `habitapp-rg`, Linux Node 22, Chile Central) | Plan `ASP-habitapprg-add8 (Basic B1: 1 vCPU, 1,75 GB RAM)` cubierto por créditos **Azure for Students** | **\$0 USD** *(cubierto por crédito académico; se detiene fuera de uso con `az webapp stop`)* |
| **Base de Datos Relacional y Almacenamiento (`avatars`)** | **Supabase Cloud** (`evewseepikzqstsvrjai`, PostgreSQL 15.8 + Storage S3, São Paulo) | **Free Tier** (500 MB BD + 1 GB Storage) | **\$0 USD** |
| **Hosting Web Frontend (`habitapp-web`)** | **Vercel Cloud** (`https://habitapp-three.vercel.app/`, Next.js 16) | **Hobby Plan** (Free Tier) | **\$0 USD** |
| **Correo Transaccional** | **Google Gmail SMTP** (`habitapp296@gmail.com` vía `Nodemailer`) | **Gratuito** (hasta 500 correos/día a cualquier destinatario) | **\$0 USD** |
| **Control de Versiones, CI/CD y Calidad Estática** | **Azure DevOps (`HabitAppOrg`) + GitHub Actions (`CarlosAcosta44`) + SonarQube Cloud** | Planes Gratuitos / Académicos para repositorios y análisis de calidad | **\$0 USD** |
| **Costo Operativo Total Mensual** | | | **\$0 USD / mes** |

---

## 5. Entornos del ecosistema

| Entorno | Propósito | URL / Ubicación real | Rama Git / Disparador | Datos utilizados |
| :--- | :--- | :--- | :--- | :--- |
| **Desarrollo (Local)** | Codificación, pruebas unitarias (`210`) y depuración local | • API: `http://localhost:4000/api/v1`<br>• Swagger: `http://localhost:4000/api/docs`<br>• Web: `http://localhost:3000`<br>• Móvil AVD: `http://10.0.2.2:4000/api/v1` | Ramas `feature/*`, `bugfix/*` y `hotfix/*` | Semillas sintéticas (`supabase/seed.sql` y `recreate-synthetic-users-v4.mjs`) |
| **QA / Staging** | Ejecución de pruebas de integración (`82`), sistema (`64`), aceptación UAT (`42`) y SonarQube Quality Gate | • SonarQube Cloud: `https://sonarcloud.io/organizations/carlosacosta44/projects`<br>• Web Preview: `https://habitapp-three.vercel.app/` | Pull Requests y push sobre rama **`develop`** | Base de datos controlada con 30 cuentas de prueba, 72 hábitos y 1.791 registros (`2.513 filas`) |
| **Producción** | Operación en vivo para sustentación y usuarios finales | • API Azure: `https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1`<br>• Web Vercel: `https://habitapp-three.vercel.app/`<br>• BD Supabase: `https://evewseepikzqstsvrjai.supabase.co`<br>• Móvil: `app-release.apk` (`v1.0.0`) | Merge / Tag `vX.Y.Z` sobre rama **`main`** (dispara `.github/workflows/azure-deploy.yml`) | Datos de dominio protegidos con **RLS en las 34 tablas** y respaldados diariamente (`TR-01`) |

---

## 6. Decisiones de arquitectura (ADR)

**Tabla 4. Registro de decisiones de arquitectura del ecosistema HabitApp**

| ADR | Decisión arquitectónica adoptada | Alternativas descartadas | Justificación técnica y de negocio |
| :---: | :--- | :--- | :--- |
| **ADR-01** | **Backend API centralizado en NestJS 11 (`habitapp-api`) como único punto de acceso a Supabase (`service_role` + RLS en las 34 tablas)** | Consultas directas desde el frontend Web/Móvil a Supabase usando `anon key` | Centralizar toda la lógica de negocio (cálculo de rachas en `UTC-5`, idempotencia de puntos, moderación administrativa) en NestJS evita duplicar reglas entre Next.js y Flutter y blinda la base de datos: ninguna tabla queda expuesta a manipulaciones desde el navegador. |
| **ADR-02** | **Autenticación propia (Custom Auth JWT + `bcrypt` en `gestion.usuarios`) desacoplada de `auth.users` de Supabase** | Depender exclusivamente de Supabase GoTrue (`auth.users`) | Al almacenar `password_hash` en `gestion.usuarios` y gestionar los tokens en `gestion.refresh_tokens` y `gestion.verificacion_tokens`, el esquema relacional queda 100 % libre de llaves foráneas propietarias de Supabase, permitiendo migrar la base de datos a cualquier PostgreSQL puro (`TR-02`). |
| **ADR-03** | **Arquitectura Limpia de 4 capas en `habitapp-web` (Next.js 16 App Router: `UI → Server Actions → Services → Repositories → apiClient`)** | Llamadas `fetch` directas dentro de componentes React (`useEffect`) | Garantiza separación de responsabilidades, validación con Zod en el servidor, manejo de errores tipado con `Result<T>`, cookies `HttpOnly` inaccesibles por XSS y una cobertura unitaria web del `95,65 %` (`PR-04`). |
| **ADR-04** | **Arquitectura *Feature-First* en 3 capas en `habitapp-mobile` (Flutter 3.47) con Riverpod, `DioClient` y `FlutterSecureStorage`** | BLoC de 5 capas o `http` nativo con `SharedPreferences` en texto plano | Riverpod provee inyección de dependencias segura en compilación; `AuthInterceptor` en Dio renueva silenciosamente el Access Token ante un `HTTP 401`, y `FlutterSecureStorage` cifra los tokens en el Keystore de Android. |
| **ADR-05** | **Procesamiento 100 % local (*on-device*) de capacidades de hardware móvil (Notificaciones locales, GPS y Biometría)** | Servidor externo de Firebase Cloud Messaging (FCM) y envío continuo de coordenadas GPS al backend | Usar `flutter_local_notifications` (`exactAllowWhileIdle`), `geolocator` en memoria local y `local_auth` (`BiometricPrompt`) garantiza que las alarmas suenen incluso sin conexión a internet y protege la privacidad física del usuario al no transmitir su ubicación por red (`ISO/IEC 25010 Safety`). |
| **ADR-06** | **Correo transaccional centralizado mediante Nodemailer + Gmail SMTP (`smtp-transport.helper.ts`)** | Uso exclusivo de Resend en modo sandbox (limitado al correo del propietario) | Gmail SMTP con Contraseña de Aplicación permite enviar enlaces reales de recuperación de contraseña (`/auth/forgot-password`) y alertas a cualquier dirección de correo electrónico sin costo ni restricción de dominio. |

---

## 7. Requisitos no funcionales de infraestructura

| Atributo de calidad (`MC-01`) | Requisito cuantitativo | Cómo lo garantiza la arquitectura desplegada |
| :--- | :--- | :--- |
| **Disponibilidad y Rendimiento** | Disponibilidad $\ge 99,9\ %$, latencia `p95 < 800 ms` y soporte de `100 VUs` concurrentes | API NestJS *stateless* en Azure App Service + índices B-Tree compuestos en PostgreSQL 15.8. En las pruebas de carga con Grafana k6 (`PR-06 §4`, `48.600` peticiones) se obtuvo **`p95 = 386 ms`**, promedio de **`179 ms`** y **`0,00 %` de errores `HTTP 5xx`**. |
| **Escalabilidad** | Escalado independiente de capa de presentación, lógica y datos | Separación física en 3 nodos independientes (Vercel Edge para Web, Azure App Service Plan B1 escalable para API y Supabase Cloud con Connection Pooler para BD). |
| **Seguridad (Defensa en Profundidad)** | `0` vulnerabilidades altas en OWASP ZAP, `0` issues de seguridad en SonarQube y `0` objetos `Unrestricted` en BD | Cifrado `TLS 1.3`, `Helmet`, `ValidationPipe` estricto, contraseñas con `bcrypt (salt=10)`, JWT `HS256`, cookies `HttpOnly`, Keystore en Android, **34/34 tablas con RLS activo** y **8/8 vistas con `security_invoker = true`**. |
| **Recuperabilidad y Respaldo** | $\text{RPO} \le 24\text{ h}$ y $\text{RTO} \le 4\text{ h}$ con regla 3-2-1 y cifrado en reposo | Script automatizado `scripts/respaldo_bd.sh` y workflow `.github/workflows/respaldo.yml` (`TR-01`) con cifrado `AES-256-CBC` y hash `SHA-256`. Tiempo real de respaldo y validación medido en simulacro: **`42,35 segundos`**. |

---

## 8. Verificación: diseño vs. despliegue real

**Tabla 5. Trazabilidad entre el diseño arquitectónico y la implementación real verificada**

| Elemento del diseño (`DS-01`) | Evidencia verificable en el despliegue real del proyecto | ¿Coincide? |
| :--- | :--- | :---: |
| **Nodo API NestJS en Azure App Service** | Servicio `habitapp-api` desplegado en el grupo de recursos **`habitapp-rg` (`Chile Central`)** mediante `.github/workflows/azure-deploy.yml` (`https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1/health`). | **Sí (100 %)** |
| **Nodo BD PostgreSQL 15.8 en Supabase Cloud** | Instancia activa `evewseepikzqstsvrjai` con las **6 migraciones consolidadas**, **34 tablas con RLS activo**, **8 vistas con `security_invoker = true`** y **2.513 filas de dominio** verificadas en `TR-01` y `TR-02`. | **Sí (100 %)** |
| **Nodo Web Frontend en Vercel** | Aplicación `habitapp-web` (`Next.js 16`) desplegada en **`https://habitapp-three.vercel.app/`** con HTTPS/TLS 1.3 activo. | **Sí (100 %)** |
| **Nodo Cliente Móvil Android (`APK`)** | Artefacto `app-release.apk` (`habitapp-mobile v1.0.0`, Flutter 3.47.0) con `DioClient`, desbloqueo biométrico, GPS *on-device* y notificaciones locales probadas en Android 10 a 14 (`PR-06 §7`). | **Sí (100 %)** |
| **Nodo de Respaldo Cifrado (`TR-01`)** | Scripts `habitapp-api/scripts/respaldo_bd.sh`, `respaldo_datos_api.mjs`, `respaldo_storage.mjs` y `.github/workflows/respaldo.yml` ejecutados con artefactos `.enc` y `.sha256` verificados. | **Sí (100 %)** |
| **Integración de Correo (`Gmail SMTP`)** | Transporte centralizado en `habitapp-api/src/core/mail/smtp-transport.helper.ts` (`habitapp296@gmail.com`) para recuperación de contraseña y alertas. | **Sí (100 %)** |

---

## Firmas

| Arquitecto / Líder Técnico | Coautor de Infraestructura | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Carlos Acosta]* | *[Firma: Nicolás Crispoca]* | |
| **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Nicolás Estiben Crispoca Caicedo | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Tech Lead / Arquitecto de Software | **Rol:** Desarrollador Full-Stack & Mobile | **Rol:** Instructor Evaluador |
| **Fecha:** 28/11/2026 | **Fecha:** 28/11/2026 | **Fecha:** 28/11/2026 |
