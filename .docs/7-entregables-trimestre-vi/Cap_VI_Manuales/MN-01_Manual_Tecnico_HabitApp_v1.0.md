![Logo SENA](./imagenes/logo_sena.png)

# CAPÍTULO VI · MN-01 — Manual Técnico del Sistema

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Guía para desarrolladores y personal de soporte y mantenimiento*  
> **FASE: EJECUCIÓN**

---

## Ficha del documento

| Campo | Valor |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — Sistema de Gestión de Hábitos Saludables |
| **Ficha** | 3278641 |
| **Equipo / Autores** | Carlos Mario Acosta Velásquez<br>Breiner Rodríguez Causil<br>Nicolás Estiben Crispoca Caicedo<br>Juan Esteban Díaz Galindo |
| **Instructor(es)** | Víctor Cortés · Javier Yara · Zaida Ojeda |
| **Criterio de evaluación** | Trimestre 6 — En el proyecto se evidencian manuales de instalación, técnico y de usuario. |
| **Versión del documento** | 1.0 |
| **Fecha** | 30/10/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 30/10/2026 | Juan Esteban Díaz Galindo | Creación del documento a partir de la plantilla y del análisis del código fuente (habitapp-api y habitapp-web). |
| 0.2 | 16/11/2026 | Juan Esteban Díaz Galindo | Incorporación de la app móvil Flutter (HabitAppFrontend) y revisión técnica. |
| 1.0 | 30/11/2026 | Carlos Mario Acosta Velásquez, Juan Esteban Díaz Galindo, Breiner Rodríguez Causil y Nicolás Estiben Crispoca Caicedo | Versión aprobada. |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Juan Esteban Díaz Galindo | ![Firma Juan Esteban Díaz Galindo](./imagenes/firma_juan_diaz.jpeg) | 16/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | ![Firma Carlos Mario Acosta Velásquez](./imagenes/firma_carlos_acosta.png) | 30/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | TR-04 Informe de capacitación |
| **Documento que lo sucede** | MN-02 Manual de usuario |
| **Norma / referente principal** | ISO/IEC/IEEE 15289 · ISO/IEC/IEEE 42010 · OpenAPI 3.x · Modelo C4 |

---

## Contenido

* [1. Introducción](#1-introducción)
* [2. Descripción general del sistema](#2-descripción-general-del-sistema)
* [3. Arquitectura](#3-arquitectura)
  * [3.1 Arquitectura lógica](#31-arquitectura-lógica)
  * [3.2 Arquitectura física](#32-arquitectura-física)
  * [3.3 Stack tecnológico](#33-stack-tecnológico)
* [4. Estructura del código fuente](#4-estructura-del-código-fuente)
* [5. Modelo de datos](#5-modelo-de-datos)
* [6. Documentación de la API](#6-documentación-de-la-api)
* [7. Seguridad](#7-seguridad)
* [8. Configuración](#8-configuración)
* [9. Pruebas](#9-pruebas)
* [10. Despliegue y CI/CD](#10-despliegue-y-cicd)
* [11. Operación y mantenimiento](#11-operación-y-mantenimiento)
* [12. Solución de problemas](#12-solución-de-problemas)
* [13. Guía para nuevos desarrolladores](#13-guía-para-nuevos-desarrolladores)
* [14. Glosario](#14-glosario)

---

---

## 1. Introducción

El presente Manual Técnico describe la arquitectura interna, estructura de código, modelo de datos, contratos de API, controles de seguridad, configuración, pruebas, despliegue y operación de **HabitApp**, con el propósito de que otro equipo de desarrollo o soporte de segundo nivel pueda comprender, mantener, corregir y extender el sistema sin depender de sus autores originales. Este documento no explica cómo operar la interfaz como usuario final (ver `MN-02 Manual de Usuario`) ni sustituye la guía de instalación paso a paso (`DS-04`), aunque la referencia.

| Campo | Detalle |
| :--- | :--- |
| **Público** | Desarrolladores, administradores de infraestructura, soporte de segundo nivel |
| **Versión del sistema** | Backend (`habitapp-api`): `v1.5.0` (`habitapp-api/package.json`) · Web (`habitapp-web`): `v1.0.0` (`habitapp-web/package.json`) · Móvil (`habitapp-mobile`): `v1.1.0` (`habitapp-mobile/pubspec.yaml`) · Especificación OpenAPI: `v1.0.0` (`habitapp-api/src/main.ts`) |
| **Repositorios** | Backend: `https://github.com/CarlosAcosta44/habitapp-api.git` · Web: `https://github.com/CarlosAcosta44/habitapp-web.git` · Móvil: `https://github.com/CarlosAcosta44/habitapp-mobile.git` *(sincronizados con Azure Repos `HabitAppOrg/HabitApp`)* |

---

## 2. Descripción general del sistema

**Objetivo:** HabitApp es una plataforma orientada al seguimiento y consolidación de hábitos positivos, que combina registro diario de cumplimiento, cálculo de rachas y métricas, gamificación (puntos, logros y ranking), interacción comunitaria (foros, retos, artículos y hábitos compartidos) y acompañamiento por entrenadores profesionales (`habitapp-web/README.md`, `habitapp-api/src/app.module.ts`).

**Alcance funcional y módulos principales:**

* **Autenticación y gestión de cuentas (`AuthModule`, `UsersModule`):** Registro local, inicio de sesión con JWT propios y refresh tokens, autenticación federada con Google (`POST /auth/google`), recuperación de contraseña por correo electrónico (`POST /auth/reset-password`, `PUT /auth/update-password`), gestión de perfil, carga de avatar en Supabase Storage, registro de token FCM y red de amigos (`habitapp-api/src/modules/auth/`, `habitapp-api/src/modules/users/`).
* **Seguimiento de hábitos (`HabitsModule`):** Creación, edición, completado y eliminación de hábitos con categorías, días de la semana, metas diarias cuantitativas y recordatorios; registro diario de progreso, desmarcado, historial y cálculo de rachas (`habitapp-api/src/modules/habits/`).
* **Comunidad y gamificación (`CommunityModule`, `ReportsModule`):** Foros con comentarios anidados, imágenes adjuntas y reacciones; retos comunitarios con inscripción, abandono y check-in diario; directorio de especialistas; lectura de artículos; publicación y clonación de hábitos comunitarios; ranking Top 100 y reportes estadísticos (`habitapp-api/src/modules/community/`, `habitapp-api/src/modules/reports/`).
* **Entrenadores / Coach (`CoachModule`):** Vinculación de pupilos/clientes, gestión CRUD de rutinas, asignación de rutinas (copiando hábitos al perfil del cliente), consulta de progreso del cliente y envío de recomendaciones (`habitapp-api/src/modules/coach/`).
* **Notificaciones (`NotificationsModule`, `MailModule`):** Bandeja de notificaciones in-app (últimas 30, marcado individual o masivo como leídas) y envío de correos transaccionales vía Gmail SMTP (Nodemailer) o Resend (`habitapp-api/src/modules/notifications/`, `habitapp-api/src/core/mail/`).
* **Administración y moderación (`AdminModule`):** Listado paginado de usuarios, cambio de estado de cuenta (`Pendiente`, `Activo`, `Suspendido`), asignación de roles, moderación (eliminación en cascada de foros y eliminación de comentarios) y frases motivacionales diarias (`habitapp-api/src/modules/admin/`).

**Usuarios (roles del sistema):**

Definidos en `UserRole` (`habitapp-api/src/modules/users/dto/user-profile.dto.ts`) y en `gestion.roles` (`habitapp-api/supabase/migrations/20261005000001_schemas_and_tables.sql`):

1. **`usuario` (`Usuario`):** Gestiona sus hábitos, registros, perfil, amigos, comunidad, notificaciones, reportes propios y vinculación con entrenadores.
2. **`entrenador` (`Entrenador`):** Posee acceso a las funciones de usuario y al módulo `Coach` para gestionar clientes, rutinas y recomendaciones.
3. **`administrador` (`Administrador`):** Posee acceso exclusivo al módulo `Admin` (gestión de usuarios, roles, estados y moderación de foros/comentarios) y acceso habilitado al módulo `Coach` (`habitapp-api/src/modules/coach/controllers/coach.controller.ts`, `habitapp-web/src/components/layout/Sidebar.tsx`).

---

## 3. Arquitectura

### 3.1 Arquitectura lógica

El backend (`habitapp-api`) implementa una **arquitectura modular en NestJS inspirada en Clean Architecture / Feature Modules** (`habitapp-api/docs/arquitectura/1-backend-nestjs.md`, `habitapp-api/src/app.module.ts`), donde cada módulo de negocio separa sus responsabilidades en `controllers/`, `services/`, `repositories/`, `dto/`, `entities/` e `interfaces/`. Ningún controlador o servicio accede directamente a Supabase: toda persistencia pasa por repositorios que inyectan `SupabaseService` (`habitapp-api/src/core/supabase/services/supabase.service.ts`).

La aplicación web (`habitapp-web`) implementa una **arquitectura de 4 capas por dominio sobre Next.js App Router** (`habitapp-web/README.md`, `habitapp-web/src/`):

1. **Presentación (`app/` y `components/`):** Server Components y Client Components que invocan Server Actions.
2. **Server Actions (`actions/`):** Verifican sesión (`requireUser`) y validan entradas con `zod` antes de delegar.
3. **Servicios (`services/`):** Lógica de negocio en el cliente/servidor web.
4. **Repositorios (`repositories/`):** Consumen los endpoints REST del backend NestJS mediante `apiClient` (`habitapp-web/src/lib/api/client.ts`) devolviendo el tipo discriminado `Result<T>` (`habitapp-web/src/lib/result.ts`).

La aplicación móvil en Flutter (`habitapp-mobile`) implementa una **arquitectura limpia orientada por funcionalidades (*feature-first*)** organizada en `lib/core/` (red HTTP con `Dio` e interceptor JWT/refresh automático, `GoRouter` con protección por rol, tema claro/oscuro) y `lib/features/` (`auth`, `onboarding`, `dashboard`, `habits`, `community`, `reports`, `profile`, `settings`, `coach`, `admin`, `notifications`, `location`), gestionando el estado reactivo mediante **Riverpod 3** (`@riverpod`, `AsyncNotifier`) y almacenamiento seguro de tokens con `flutter_secure_storage`.

![Figura 1. Arquitectura lógica de HabitApp (backend NestJS y aplicación web Next.js)](./imagenes/MN-01_figura1_arquitectura_logica.png)

*Figura 1. Arquitectura lógica de HabitApp (backend NestJS y aplicación web Next.js)*

### 3.2 Arquitectura física

El detalle de despliegue y topología de infraestructura corresponde al documento **DS-01**. A partir de los archivos de configuración (`habitapp-api/src/main.ts`, `habitapp-api/Dockerfile`, `habitapp-api/docker-compose.yml`, `habitapp-api/.github/workflows/azure-deploy.yml`, `habitapp-web/.env.example`), se verifica la siguiente comunicación física:

![Figura 2. Arquitectura física y comunicación entre componentes](./imagenes/MN-01_figura2_arquitectura_fisica.png)

*Figura 2. Arquitectura física y comunicación entre componentes*

### 3.3 Stack tecnológico

**Tabla 1. Stack tecnológico**

| Capa | Tecnología | Versión | Justificación |
| :--- | :--- | :--- | :--- |
| **Backend** | NestJS (`@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`), Node.js, TypeScript | NestJS `^11.0.1`, Node `20.x`, TypeScript `^5.7.3` (`habitapp-api/package.json`) | Framework modular con inyección de dependencias, pipes globales de validación, guards reutilizables e integración nativa con Swagger/OpenAPI. |
| **ORM / acceso a datos** | `@supabase/supabase-js` (y dependencia `pg` en `package.json`) | `@supabase/supabase-js` `^2.108.1`, `pg` `^8.23.0` (`habitapp-api/package.json`) | El proyecto no usa ORM tradicional; consulta directamente los esquemas PostgreSQL (`gestion`, `seguimiento`, `comunidad`) y buckets de Storage mediante `SupabaseService` (`habitapp-api/src/core/supabase/services/supabase.service.ts`). |
| **Frontend web** | Next.js (App Router), React, Tailwind CSS, Zod, Framer Motion, Lucide React | Next.js `16.2.1`, React `19.2.4`, Tailwind CSS `^4`, Zod `^4.3.6`, Framer Motion `^12.38.0`, Lucide React `^1.7.0` (`habitapp-web/package.json`) | Renderizado híbrido SSR/CSR con Server Actions, tipado estricto con TypeScript `^5`, validación de formularios/acciones con Zod y utilidades de UI consistentes. |
| **Móvil** | Flutter / Dart | Flutter `3.47.0` · Dart `^3.11.0` (`flutter_riverpod ^3.4.2`, `go_router ^14.2.1`, `dio ^5.4.0`, `google_sign_in ^6.2.1`, `fl_chart ^1.2.0`, `pdf ^3.13.0`) | Cliente móvil multiplataforma con arquitectura feature-first, biometría (`local_auth`), notificaciones locales/FCM y reportes PDF (`habitapp-mobile/pubspec.yaml`). |
| **Base de datos** | PostgreSQL alojado en Supabase | PostgreSQL `15.8` (Supabase Cloud `evewseepikzqstsvrjai`) | Base de datos relacional multi-esquema (`gestion`, `seguimiento`, `comunidad`, 34 tablas y 8 vistas con `security_invoker = true`) con triggers PL/pgSQL y Row Level Security (RLS) activo en todas las tablas (`habitapp-api/supabase/migrations/`). |
| **Autenticación** | `@nestjs/jwt`, `passport`, `passport-jwt`, `bcrypt`, `google-auth-library`, `cookie-parser` | `@nestjs/jwt` `^11.0.2`, `passport-jwt` `^4.0.1`, `bcrypt` `^6.0.0`, `google-auth-library` `^11.1.0` (`habitapp-api/package.json`) | Emisión y verificación propia de access tokens (`15m` en login/refresh; `7d` en OAuth Google) y refresh tokens (`7d`) vía cookies HTTP-only en web y Bearer JWT para clientes API (`auth.service.ts`, `auth.controller.ts`). |
| **Pruebas** | Backend: Jest, `@nestjs/testing`, Supertest, k6 · Web: Jest, Testing Library, Playwright · Móvil: Flutter Test | Backend: `jest ^30.0.0`, `supertest ^7.2.2`, `k6` · Web: `jest`, `@playwright/test ^1.61.0` · Móvil: `flutter_test` (Flutter `3.47.0`) | 210 pruebas unitarias (130 API + 48 Web + 32 Móvil), integración Supertest/Web↔API, 12 escenarios E2E Playwright, carga/estrés k6 y colección Postman (`habitapp-api/test/`, `habitapp-web/tests/`, `habitapp-mobile/test/`). |

---

## 4. Estructura del código fuente

#### Árbol de carpetas — Backend (habitapp-api/)

*estructura · Backend (habitapp-api/):*

```text
habitapp-api/
├── .github/workflows/           # Pipelines CI (ci.yml), despliegue Azure (azure-deploy.yml) y SonarQube (build.yml)
├── docs/                        # Documentación técnica interna (api/, arquitectura/, guias/)
├── scratch/                     # Scripts auxiliares temporales (seed_history.js)
├── scripts/                     # Utilidades de mantenimiento (generate-openapi.ts, manejo de usuarios sintéticos)
├── src/
│   ├── @types/                  # Declaraciones TypeScript personalizadas (passport-microsoft.d.ts)
│   ├── core/
│   │   ├── common/              # Decoradores (@Roles, @CurrentUser), DTOs compartidos y Guards (JwtAuthGuard, RolesGuard, OAuth)
│   │   ├── health/              # HealthController (/api/v1/health, /api/v1/health/debug-sentry)
│   │   ├── mail/                # MailService y helper SMTP Gmail / Resend
│   │   └── supabase/            # SupabaseModule y SupabaseService (cliente singleton con service role)
│   ├── modules/
│   │   ├── admin/               # Administración de usuarios, moderación de foros/comentarios y frases diarias (quotes)
│   │   ├── auth/                # Registro, login, refresh, logout, OAuth Google/Facebook, recuperación de contraseña y JwtStrategy
│   │   ├── coach/               # Gestión de clientes/pupilos, rutinas, asignación y recomendaciones
│   │   ├── community/           # Foros, comentarios, reacciones, retos, especialistas, artículos y hábitos compartidos
│   │   ├── habits/              # CRUD de hábitos, categorías, recordatorios, registros diarios y cálculo de rachas
│   │   ├── notifications/       # Notificaciones in-app y servicio auxiliar de correo
│   │   ├── reports/             # Ranking Top 100, resúmenes por período y comparativos (con caché)
│   │   └── users/               # Perfil propio, avatar, FCM token, logros, historial de puntos, amigos y vinculación de coach
│   ├── app.module.ts            # Módulo raíz (ConfigModule, ThrottlerModule, SentryGlobalFilter y módulos de negocio)
│   └── main.ts                  # Bootstrap: Helmet, cookie-parser, prefijo /api/v1, CORS, ValidationPipe y Swagger (/api/docs)
├── supabase/
│   ├── config.toml              # Configuración de Supabase local
│   ├── migrations/              # 6 migraciones SQL (esquemas, restricciones, índices, triggers/funciones, RLS, logros)
│   └── seed.sql                 # Datos semilla
├── test/                        # Pruebas E2E (*.e2e-spec.ts), performance (k6) y sistema (security-nf.system-spec.ts)
├── Dockerfile                   # Build multi-stage Node 20 Alpine
├── docker-compose.yml           # Servicios locales api + redis:7-alpine
├── openapi.yaml / swagger.json  # Especificación OpenAPI 3.0 exportada
└── package.json                 # Dependencias y scripts npm
```

#### Árbol de carpetas — Aplicación Web (habitapp-web/)

*estructura · Aplicación Web (habitapp-web/):*

```text
habitapp-web/
├── .docs/                       # Documentación de diseño, SQL histórico, QA (PR-01..PR-09) y legacy
├── .github/workflows/           # Pipeline CI (ci.yml: lint, tsc --noEmit, build)
├── public/                      # Recursos estáticos (images/, landing/)
├── src/
│   ├── actions/                 # Server Actions Next.js por dominio (auth, habito, registro, comunidad, coach, admin, etc.)
│   ├── app/
│   │   ├── (auth)/              # Vistas públicas de autenticación (/login, /register, /forgot-password, /update-password)
│   │   ├── (dashboard)/         # Vistas protegidas (/habitos, /comunidad, /reportes, /ranking, /perfil, /notificaciones, /ajustes, /entrenador, /admin)
│   │   ├── api/                 # Route Handlers propios de Next.js (/api/health, /api/debug-sentry)
│   │   ├── legal/               # Páginas informativas (/legal/privacy, /legal/terms)
│   │   ├── layout.tsx / page.tsx# Layout raíz y landing page pública
│   ├── components/              # Componentes UI agrupados por dominio y modales reutilizables
│   ├── domain/                  # Tipos e interfaces TypeScript de dominio (*.types.ts)
│   ├── hooks/                   # Custom React hooks (useHabitForm.ts)
│   ├── lib/                     # Utilidades (api/client.ts, auth/require-user.ts, auth/session-cookies.ts, result.ts, date-utils.ts)
│   ├── repositories/            # Clientes HTTP por dominio que consumen habitapp-api vía apiClient
│   └── services/                # Capa de servicios de dominio en frontend
├── tests/
│   ├── e2e/                     # Pruebas end-to-end con Playwright
│   └── integration/             # Pruebas de integración web-api con Jest
├── middleware.ts                # Protección de rutas por cookie access_token y redirecciones
├── jest.config.cjs              # Configuración de pruebas unitarias Jest
├── playwright.config.ts         # Configuración de Playwright
└── package.json                 # Dependencias y scripts npm
```

#### Árbol de carpetas — Aplicación Móvil (HabitAppFrontend)

```text
habitapp-mobile/
├── lib/
│   ├── core/                    # Red (Dio + AuthInterceptor), GoRouter con guards de rol, tema y helpers (role_utils.dart)
│   └── features/
│       ├── admin/               # Panel de Administración móvil (Resumen, Usuarios, Moderación)
│       ├── auth/                # Login/registro, Google Sign-In, biometría (local_auth) y completar perfil
│       ├── coach/               # Portal del Entrenador (clientes, progreso, rutinas, recomendaciones)
│       ├── community/           # Foros, retos, hábitos compartidos, artículos y especialistas verificados
│       ├── dashboard/           # Dashboard diario, calendario semanal y retos inscritos
│       ├── habits/              # CRUD de hábitos, check-in, rachas y hábitos archivados
│       ├── location/            # Geolocalización on-device (geolocator)
│       ├── notifications/       # Recordatorios locales y Firebase Cloud Messaging (FCM)
│       ├── onboarding/          # Carrusel de inducción inicial
│       ├── profile/             # Perfil de usuario, estadísticas y red de amigos
│       ├── reports/             # Gráficas fl_chart y generación de reportes PDF
│       └── settings/            # Preferencias, tema, entrenador vinculado, Google y Políticas/Condiciones
└── test/                        # 32 pruebas unitarias y de widgets (flutter_test)
```

#### Convenciones de código

Deducidas del código fuente, `habitapp-api/eslint.config.js`, `habitapp-api/.prettierrc` y `habitapp-web/eslint.config.mjs`:

| Convención | Regla |
| :--- | :--- |
| **Nombres de clases, tipos e interfaces** | `PascalCase` para clases de NestJS, DTOs, entidades, componentes React e interfaces (`AuthController`, `CreateHabitDto`, `AdminDashboardInteractive`, `AppUser`). |
| **Nombres de archivos** | `kebab-case` con sufijo de rol arquitectónico en backend (`auth.controller.ts`, `habits.service.ts`, `coach.repository.ts`, `user-profile.dto.ts`, `jwt-auth.guard.ts`). En web: `PascalCase.tsx` para componentes UI (`Sidebar.tsx`, `HabitCard.tsx`), `kebab-case` o `dominio.tipo.ts` para lógica (`session-cookies.ts`, `habito.actions.ts`, `habito.service.ts`) y `page.tsx` / `layout.tsx` para rutas App Router. |
| **Nombres de endpoints** | Prefijo global `/api/v1` (`habitapp-api/src/main.ts`), rutas en minúsculas separadas por guiones cuando son compuestas (`kebab-case`, p. ej. `/auth/reset-password`, `/coach/available-clients`, `/users/me/points-history`, `/community/upload-image`), sustantivos en plural para colecciones (`/users`, `/habits`, `/routines`, `/notifications`) y mezcla de identificadores/acciones en español e inglés heredados (`foros`, `retos`, `categorias`, `completar`, `desmarcar`). |
| **Manejo de errores** | **Backend:** Excepciones HTTP estándar de NestJS (`BadRequestException`, `UnauthorizedException`, `ForbiddenException`, `NotFoundException`, `ConflictException`, `InternalServerErrorException`), validación automática vía `ValidationPipe` global y captura global mediante `SentryGlobalFilter` (`app.module.ts`). **Web:** Patrón `Result<T>` (`ok(data)` / `err(message)`) en `repositories/` y `apiClient` (`habitapp-web/src/lib/result.ts`, `client.ts`) evitando `try/catch` dispersos en capas superiores. |
| **Logging y formato** | **Backend:** `NestFactory.create(AppModule, { logger: ['error', 'warn'] })` en `main.ts` y `Logger` de `@nestjs/common` en servicios de correo (`MailService`). **Web:** `console.error` en fallas de red dentro de `apiClient` (`client.ts`) y envío de excepciones a Sentry en producción (`sentry.*.config.ts`). Formato en API con Prettier (`singleQuote: true`, `trailingComma: 'all'`, `habitapp-api/.prettierrc`) y ESLint 9 en ambos repos (`no-unused-vars` en API con prefijo `_` permitido). |

---

## 5. Modelo de datos

La base de datos reside en **PostgreSQL (Supabase)** y está segmentada en tres esquemas: `gestion`, `seguimiento` y `comunidad` (`habitapp-api/supabase/migrations/20261005000001_schemas_and_tables.sql`, `20261005000002_constraints.sql`).

#### Diagrama Entidad-Relación

Por legibilidad, el modelo entidad-relación se presenta en tres diagramas, uno por esquema de la base de datos. Las entidades con borde punteado pertenecen a otro esquema y se muestran solo como referencia de la relación.

![Figura 3. Modelo entidad-relación — esquema gestion](./imagenes/MN-01_figura3_mer_esquema_gestion.png)

*Figura 3. Modelo entidad-relación — esquema gestion*

![Figura 4. Modelo entidad-relación — esquema seguimiento](./imagenes/MN-01_figura4_mer_esquema_seguimiento.png)

*Figura 4. Modelo entidad-relación — esquema seguimiento*

![Figura 5. Modelo entidad-relación — esquema comunidad](./imagenes/MN-01_figura5_mer_esquema_comunidad.png)

*Figura 5. Modelo entidad-relación — esquema comunidad*

**Tabla 2. Diccionario de datos**

Fuente: `habitapp-api/supabase/migrations/20261005000001_schemas_and_tables.sql` y `habitapp-api/supabase/migrations/20261005000002_constraints.sql`.

| Tabla | Campo | Tipo | Nulo | Clave | Descripción |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `gestion.roles` | `idrol` | `uuid` | No | PK | Identificador único del rol (`gen_random_uuid()`). |
| `gestion.roles` | `nombrerol` | `varchar(45)` | No | UK | Nombre del rol (`Usuario`, `Entrenador`, `Administrador`). |
| `gestion.roles` | `descripcion` | `varchar(100)` | Sí | — | Descripción funcional del rol. |
| `gestion.usuarios` | `idusuario` | `uuid` | No | PK | Identificador único del usuario. |
| `gestion.usuarios` | `nombre` | `varchar(45)` | No | — | Primer nombre del usuario. |
| `gestion.usuarios` | `apellido` | `varchar(45)` | No | — | Apellido del usuario. |
| `gestion.usuarios` | `telefono` | `varchar(20)` | Sí | — | Teléfono de contacto. |
| `gestion.usuarios` | `genero` | `varchar(20)` | Sí | — | Género (`Masculino`, `Femenino`, `Otro`). |
| `gestion.usuarios` | `fechanacimiento` | `date` | Sí | — | Fecha de nacimiento. |
| `gestion.usuarios` | `fotoperfil` | `varchar(200)` | Sí | — | URL pública de la foto de perfil. |
| `gestion.usuarios` | `estado` | `varchar(20)` | No | — | Estado operativo (`Activo`, `Inactivo`, `Suspendido`; default `'Activo'`). |
| `gestion.usuarios` | `puntostotales` | `integer` | No | — | Puntos acumulados de gamificación (default `0`). |
| `gestion.usuarios` | `idrol` | `uuid` | No | FK | Referencia a `gestion.roles(idrol)`. |
| `gestion.usuarios` | `email` | `varchar(255)` | No | UK | Correo electrónico único de acceso. |
| `gestion.usuarios` | `password_hash` | `varchar(255)` | Sí | — | Hash bcrypt de contraseña (nulo si solo usa OAuth). |
| `gestion.usuarios` | `email_verified` | `boolean` | No | — | Indica si el correo fue verificado (default `false`). |
| `gestion.usuarios` | `estado_cuenta` | `varchar(20)` | No | — | Estado de cuenta (`Pendiente`, `Activo`, `Suspendido`; default `'Activo'`). |
| `gestion.usuarios` | `fcm_token` | `varchar(255)` | Sí | — | Token de Firebase Cloud Messaging para notificaciones push. |
| `gestion.administradores` | `idadministrador` | `uuid` | No | PK | Identificador del perfil administrador. |
| `gestion.administradores` | `estadoadmin` | `varchar(20)` | Sí | — | Estado del administrador (`Activo`, `Inactivo`). |
| `gestion.administradores` | `idusuario` | `uuid` | No | FK, UK | Referencia única a `gestion.usuarios(idusuario)`. |
| `gestion.identidades` | `id` | `uuid` | No | PK | Identificador del vínculo OAuth/local. |
| `gestion.identidades` | `idusuario` | `uuid` | No | FK | Referencia a `gestion.usuarios(idusuario)` (`ON DELETE CASCADE`). |
| `gestion.identidades` | `provider` | `varchar(30)` | No | UK | Proveedor (`google`, `facebook`, `microsoft`, `local`). |
| `gestion.identidades` | `provider_id` | `varchar(255)` | No | UK | Identificador en el proveedor externo (UK compuesta `provider, provider_id`). |
| `gestion.identidades` | `provider_email` | `varchar(255)` | Sí | — | Correo reportado por el proveedor. |
| `gestion.identidades` | `created_at` | `timestamp` | No | — | Fecha de creación del vínculo. |
| `gestion.refresh_tokens` *(definición 1)* | `id` | `uuid` | No | PK | Identificador del refresh token. |
| `gestion.refresh_tokens` *(definición 1)* | `idusuario` | `uuid` | No | FK | Referencia a `gestion.usuarios(idusuario)` (`ON DELETE CASCADE`). |
| `gestion.refresh_tokens` *(definición 1)* | `token_hash` | `varchar(255)` | No | UK | Hash único del token de refresco. |
| `gestion.refresh_tokens` *(definición 1)* | `family_id` | `uuid` | No | — | Identificador de familia de rotación de tokens. |
| `gestion.refresh_tokens` *(definición 1)* | `expires_at` | `timestamp` | No | — | Fecha y hora de expiración. |
| `gestion.refresh_tokens` *(definición 1)* | `revoked_at` | `timestamp` | Sí | — | Fecha de revocación si aplica. |
| `gestion.refresh_tokens` *(definición 1)* | `created_at` | `timestamp` | No | — | Fecha de creación. |
| `gestion.refresh_tokens` | `idtoken`, `idusuario`, `token`, `expiracion`, `revocado`, `fechacreacion` | `uuid`, `uuid`, `varchar(255)`, `timestamp`, `boolean`, `timestamp` | — | PK(`idtoken`), UK(`token`), FK(`idusuario`) | Tabla única consolidada en `20261005000001_schemas_and_tables.sql` con RLS habilitado (`20261005000005_rls_policies.sql`) para gestionar la rotación y revocación de refresh tokens. |
| `gestion.verificacion_tokens` | `id` | `uuid` | No | PK | Identificador del token de verificación/recuperación. |
| `gestion.verificacion_tokens` | `idusuario` | `uuid` | No | FK | Referencia a `gestion.usuarios(idusuario)` (`ON DELETE CASCADE`). |
| `gestion.verificacion_tokens` | `token_hash` | `varchar(255)` | No | UK | Hash del token. |
| `gestion.verificacion_tokens` | `tipo` | `varchar(30)` | No | — | Tipo (`verificacion_email`, `reset_password`). |
| `gestion.verificacion_tokens` | `expires_at` | `timestamp` | No | — | Fecha de expiración. |
| `gestion.verificacion_tokens` | `used_at` | `timestamp` | Sí | — | Fecha de uso. |
| `gestion.verificacion_tokens` | `created_at` | `timestamp` | No | — | Fecha de creación. |
| `gestion.amigos` | `idamistad` | `uuid` | No | PK | Identificador de la relación de amistad. |
| `gestion.amigos` | `idusuario_solicitante` | `uuid` | No | FK | Usuario que envía la solicitud (`<> receptor`). |
| `gestion.amigos` | `idusuario_receptor` | `uuid` | No | FK | Usuario que recibe la solicitud. |
| `gestion.amigos` | `estado` | `varchar(20)` | No | — | `Pendiente`, `Aceptado`, `Rechazado` o `Bloqueado` (default `'Pendiente'`). |
| `gestion.amigos` | `fechasolicitud` | `date` | No | — | Fecha de solicitud (default `CURRENT_DATE`). |
| `gestion.amigos` | `fecharespuesta` | `date` | Sí | — | Fecha de respuesta. |
| `gestion.historial_puntos` | `idhistorial` | `uuid` | No | PK | Identificador del movimiento de puntos. |
| `gestion.historial_puntos` | `puntos` | `integer` | No | — | Cantidad de puntos sumados o restados. |
| `gestion.historial_puntos` | `motivo` | `varchar(100)` | No | — | Motivo del ajuste de puntos. |
| `gestion.historial_puntos` | `fecha` | `date` | No | — | Fecha del registro (default `CURRENT_DATE`). |
| `gestion.historial_puntos` | `idusuario` | `uuid` | No | FK | Referencia a `gestion.usuarios(idusuario)`. |
| `gestion.logros` | `idlogro` | `uuid` | No | PK | Identificador del logro en catálogo. |
| `gestion.logros` | `nombre` | `varchar(100)` | No | UK | Nombre único del logro. |
| `gestion.logros` | `descripcion` | `varchar(300)` | No | — | Criterio o descripción del logro. |
| `gestion.logros` | `icono` | `varchar(20)` | No | — | Emoji o ícono representativo. |
| `gestion.logros` | `puntos_recompensa` | `integer` | Sí | — | Puntos otorgados al desbloquear (default `0`). |
| `gestion.logros` | `tipo` | `varchar(50)` | Sí | — | Categoría del logro (`Racha`, `Retos`, `Hábitos`, `Comunidad`, `General`). |
| `gestion.usuario_logro` | `idusuario` | `uuid` | No | PK, FK | Referencia a `gestion.usuarios(idusuario)`. |
| `gestion.usuario_logro` | `idlogro` | `uuid` | No | PK, FK | Referencia a `gestion.logros(idlogro)`. |
| `gestion.usuario_logro` | `fechaobtenido` | `date` | No | — | Fecha de obtención (default `CURRENT_DATE`). |
| `gestion.notificaciones` | `idnotificacion` | `uuid` | No | PK | Identificador de la notificación. |
| `gestion.notificaciones` | `mensaje` | `varchar(200)` | No | — | Contenido del mensaje de notificación. |
| `gestion.notificaciones` | `tipo` | `varchar(45)` | Sí | — | Tipo (`Habito`, `Comunidad`, `Entrenador`, `Sistema`). |
| `gestion.notificaciones` | `leida` | `boolean` | No | — | Estado de lectura (default `false`). |
| `gestion.notificaciones` | `fecha` | `timestamp` | No | — | Fecha de creación (default `CURRENT_TIMESTAMP`). |
| `gestion.notificaciones` | `idusuario` | `uuid` | No | FK | Usuario destinatario. |
| `seguimiento.categorias_habitos` | `idcategoria` | `uuid` | No | PK | Identificador de categoría de hábito. |
| `seguimiento.categorias_habitos` | `nombre` | `varchar(45)` | No | UK | Nombre único de la categoría. |
| `seguimiento.categorias_habitos` | `descripcion` | `varchar(200)` | Sí | — | Descripción de la categoría. |
| `seguimiento.categorias_habitos` | `icono` | `varchar(50)` | Sí | — | Ícono de la categoría. |
| `seguimiento.habitos` | `idhabito` | `uuid` | No | PK | Identificador del hábito. |
| `seguimiento.habitos` | `nombre` | `varchar(45)` | No | — | Nombre del hábito. |
| `seguimiento.habitos` | `descripcion` | `varchar(200)` | Sí | — | Descripción opcional. |
| `seguimiento.habitos` | `fechainicio` | `date` | No | — | Fecha de inicio (default `CURRENT_DATE`). |
| `seguimiento.habitos` | `fechafin` | `date` | Sí | — | Fecha límite opcional. |
| `seguimiento.habitos` | `estado` | `varchar(20)` | No | — | Estado (`Activo`, `Inactivo`, `Completado`; `chk_habitos_estado` incluye además `Archivado`, `Pausado`). |
| `seguimiento.habitos` | `puntos` | `integer` | No | — | Puntos por cumplimiento (`>= 0`, default `0`). |
| `seguimiento.habitos` | `idusuario` | `uuid` | No | FK | Propietario del hábito (`gestion.usuarios`). |
| `seguimiento.habitos` | `idcategoria` | `uuid` | No | FK | Categoría (`seguimiento.categorias_habitos`). |
| `seguimiento.habitos` | `meta_diaria` | `integer` | No | — | Meta numérica diaria (default `1`). |
| `seguimiento.habitos` | `unidad_medida` | `varchar(30)` | No | — | Unidad de medida (default `'veces'`). |
| `seguimiento.habitos` | `dias_semana` | `smallint[]` | Sí | — | Días activos `1..7` (default `{1,2,3,4,5,6,7}`). |
| `seguimiento.registro_habitos` | `idregistro` | `uuid` | No | PK | Identificador del registro diario. |
| `seguimiento.registro_habitos` | `fecha` | `date` | No | UK | Fecha del registro (UK `idhabito, idusuario, fecha`). |
| `seguimiento.registro_habitos` | `completado` | `boolean` | No | — | Indica si la meta diaria se completó (default `false`). |
| `seguimiento.registro_habitos` | `puntos_ganados` | `integer` | No | — | Puntos otorgados en la fecha (default `0`). |
| `seguimiento.registro_habitos` | `observacion` | `varchar(200)` | Sí | — | Nota opcional del usuario. |
| `seguimiento.registro_habitos` | `idhabito` | `uuid` | No | FK, UK | Hábito asociado (`seguimiento.habitos`). |
| `seguimiento.registro_habitos` | `idusuario` | `uuid` | No | FK, UK | Usuario propietario (`gestion.usuarios`). |
| `seguimiento.registro_habitos` | `progreso_actual` | `integer` | No | — | Avance acumulado del día (default `0`). |
| `seguimiento.recordatorios` | `idrecordatorio` | `uuid` | No | PK | Identificador del recordatorio. |
| `seguimiento.recordatorios` | `mensaje` | `varchar(100)` | No | — | Texto del recordatorio. |
| `seguimiento.recordatorios` | `hora` | `time` | No | — | Hora programada. |
| `seguimiento.recordatorios` | `frecuencia` | `varchar(20)` | No | — | `Diario`, `Semanal` o `Mensual`. |
| `seguimiento.recordatorios` | `activo` | `boolean` | No | — | Si el recordatorio está habilitado (default `true`). |
| `seguimiento.recordatorios` | `idhabito` | `uuid` | No | FK | Hábito asociado (`seguimiento.habitos`). |
| `seguimiento.perfil_salud` | `idperfil` | `uuid` | No | PK | Identificador del registro de salud. |
| `seguimiento.perfil_salud` | `peso` | `numeric(5,2)` | Sí | — | Peso corporal. |
| `seguimiento.perfil_salud` | `altura` | `numeric(5,2)` | Sí | — | Estatura. |
| `seguimiento.perfil_salud` | `nivelactividad` | `varchar(20)` | Sí | — | `Sedentario`, `Moderado`, `Activo` o `Muy Activo`. |
| `seguimiento.perfil_salud` | `objetivo` | `varchar(100)` | Sí | — | Objetivo físico o de bienestar. |
| `seguimiento.perfil_salud` | `fecha` | `date` | No | — | Fecha de medición (default `CURRENT_DATE`). |
| `seguimiento.perfil_salud` | `idusuario` | `uuid` | No | FK | Usuario asociado. |
| `seguimiento.entrenadores` | `identrenador` | `uuid` | No | PK | Identificador del entrenador. |
| `seguimiento.entrenadores` | `especialidad` | `varchar(45)` | Sí | — | Área de especialidad. |
| `seguimiento.entrenadores` | `certificacion` | `varchar(100)` | Sí | — | Certificación profesional. |
| `seguimiento.entrenadores` | `experiencia` | `integer` | Sí | — | Años de experiencia. |
| `seguimiento.entrenadores` | `idusuario` | `uuid` | No | FK, UK | Usuario asociado (`gestion.usuarios`). |
| `seguimiento.entrenadores` | `latitud` | `numeric(10,8)` | Sí | — | Coordenada geográfica de ubicación. |
| `seguimiento.entrenadores` | `longitud` | `numeric(11,8)` | Sí | — | Coordenada geográfica de ubicación. |
| `seguimiento.usuario_entrenador` | `idusuario` | `uuid` | No | PK, FK | Usuario/pupilo (`gestion.usuarios`). |
| `seguimiento.usuario_entrenador` | `identrenador` | `uuid` | No | PK, FK | Entrenador asignado (`seguimiento.entrenadores`). |
| `seguimiento.usuario_entrenador` | `fechainicio` | `date` | No | — | Fecha de vinculación (default `CURRENT_DATE`). |
| `seguimiento.rutinas` | `idrutina` | `uuid` | No | PK | Identificador de la plantilla de rutina. |
| `seguimiento.rutinas` | `tipo` | `varchar(30)` | No | — | Tipo o nombre corto de la rutina. |
| `seguimiento.rutinas` | `descripcion` | `varchar(500)` | Sí | — | Detalle de la rutina. |
| `seguimiento.rutinas` | `duracion` | `integer` | Sí | — | Duración estimada (`>= 0`). |
| `seguimiento.rutinas` | `objetivo` | `varchar(200)` | Sí | — | Objetivo esperado de la rutina. |
| `seguimiento.rutinas` | `nivel` | `varchar(20)` | No | — | `Principiante`, `Intermedio` o `Avanzado`. |
| `seguimiento.rutinas` | `identrenador` | `uuid` | No | FK | Entrenador creador (`seguimiento.entrenadores`). |
| `seguimiento.usuario_rutina` | `idusuario` | `uuid` | No | PK, FK | Cliente asignado (`gestion.usuarios`). |
| `seguimiento.usuario_rutina` | `idrutina` | `uuid` | No | PK, FK | Rutina asignada (`seguimiento.rutinas`). |
| `seguimiento.usuario_rutina` | `fechainicio` | `date` | No | — | Fecha de asignación (default `CURRENT_DATE`). |
| `seguimiento.usuario_rutina` | `estado` | `varchar(20)` | No | — | `Activo`, `Completado` o `Abandonado` (default `'Activo'`). |
| `seguimiento.seguimientos` | `idseguimiento` | `uuid` | No | PK | Identificador del seguimiento clínico/coach. |
| `seguimiento.seguimientos` | `fecha` | `date` | No | — | Fecha del seguimiento (default `CURRENT_DATE`). |
| `seguimiento.seguimientos` | `progreso` | `varchar(100)` | Sí | — | Resumen de progreso reportado. |
| `seguimiento.seguimientos` | `observaciones` | `varchar(200)` | Sí | — | Recomendaciones u observaciones del entrenador. |
| `seguimiento.seguimientos` | `identrenador` | `uuid` | No | FK | Entrenador autor (`seguimiento.entrenadores`). |
| `seguimiento.seguimientos` | `idusuario` | `uuid` | No | FK | Cliente evaluado (`gestion.usuarios`). |
| `comunidad.foros` | `idforo` | `uuid` | No | PK | Identificador del foro. |
| `comunidad.foros` | `titulo` | `varchar(45)` | No | — | Título del foro (no vacío). |
| `comunidad.foros` | `descripcion` | `varchar(200)` | Sí | — | Descripción del tema. |
| `comunidad.foros` | `categoria` | `varchar(45)` | Sí | — | Categoría del foro. |
| `comunidad.foros` | `estado` | `varchar(20)` | No | — | `Abierto` o `Cerrado` (default `'Abierto'`). |
| `comunidad.foros` | `fechacreacion` | `date` | No | — | Fecha de creación (default `CURRENT_DATE`). |
| `comunidad.foros` | `idusuario` | `uuid` | Sí | FK | Usuario creador (`gestion.usuarios`). |
| `comunidad.foros` | `imagen_url` | `text` | Sí | — | Imagen adjunta opcional. |
| `comunidad.foro_administrador` | `idforo` | `uuid` | No | PK, FK | Foro administrado (`comunidad.foros`). |
| `comunidad.foro_administrador` | `idadministrador` | `uuid` | No | PK, FK | Administrador asignado (`gestion.administradores`). |
| `comunidad.usuario_foro` | `idusuario` | `uuid` | No | PK, FK | Usuario suscrito (`gestion.usuarios`). |
| `comunidad.usuario_foro` | `idforo` | `uuid` | No | PK, FK | Foro suscrito (`comunidad.foros`). |
| `comunidad.comentarios` | `idcomentario` | `uuid` | No | PK | Identificador del comentario. |
| `comunidad.comentarios` | `contenido` | `varchar(500)` | No | — | Texto del comentario (no vacío). |
| `comunidad.comentarios` | `fechapublicacion` | `date` | No | — | Fecha de publicación (default `CURRENT_DATE`). |
| `comunidad.comentarios` | `idcomentario_padre` | `uuid` | Sí | FK | Comentario padre para respuestas anidadas (`comunidad.comentarios`). |
| `comunidad.comentarios` | `idforo` | `uuid` | No | FK | Foro al que pertenece (`comunidad.foros`). |
| `comunidad.comentarios` | `idusuario` | `uuid` | No | FK | Autor (`gestion.usuarios`). |
| `comunidad.comentarios` | `imagen_url` | `text` | Sí | — | Imagen adjunta opcional. |
| `comunidad.articulos` | `idarticulo` | `uuid` | No | PK | Identificador del artículo educativo. |
| `comunidad.articulos` | `titulo` | `varchar(100)` | No | — | Título del artículo (no vacío). |
| `comunidad.articulos` | `contenido` | `varchar(5000)` | No | — | Cuerpo del artículo. |
| `comunidad.articulos` | `categoria` | `varchar(45)` | Sí | — | Categoría temática. |
| `comunidad.articulos` | `estado` | `varchar(20)` | No | — | `Borrador`, `Publicado` o `Archivado` (default `'Publicado'`). |
| `comunidad.articulos` | `fechapublicacion` | `date` | No | — | Fecha de publicación (default `CURRENT_DATE`). |
| `comunidad.administrador_articulo` | `idadministrador` | `uuid` | No | PK, FK | Administrador autor (`gestion.administradores`). |
| `comunidad.administrador_articulo` | `idarticulo` | `uuid` | No | PK, FK | Artículo (`comunidad.articulos`). |
| `comunidad.reacciones` | `idreaccion` | `uuid` | No | PK | Identificador de la reacción. |
| `comunidad.reacciones` | `tipo` | `varchar(20)` | No | — | `Me gusta`, `Me motiva` o `Util`. |
| `comunidad.reacciones` | `idusuario` | `uuid` | No | FK, UK | Usuario que reacciona (UK con artículo o comentario). |
| `comunidad.reacciones` | `idcomentario` | `uuid` | Sí | FK, UK | Comentario objetivo (exclusivo con `idarticulo`). |
| `comunidad.reacciones` | `idarticulo` | `uuid` | Sí | FK, UK | Artículo objetivo (exclusivo con `idcomentario`). |
| `comunidad.habitos_publicados` | `idpublicacion` | `uuid` | No | PK | Identificador de hábito compartido en comunidad. |
| `comunidad.habitos_publicados` | `idusuario` | `uuid` | No | FK | Autor que comparte (`gestion.usuarios`). |
| `comunidad.habitos_publicados` | `nombre_habito` | `varchar(100)` | No | — | Nombre del hábito compartido. |
| `comunidad.habitos_publicados` | `descripcion` | `varchar(250)` | Sí | — | Descripción del hábito. |
| `comunidad.habitos_publicados` | `idcategoria` | `uuid` | Sí | FK | Categoría (`seguimiento.categorias_habitos`). |
| `comunidad.habitos_publicados` | `meta_diaria` | `integer` | Sí | — | Meta diaria sugerida (default `1`). |
| `comunidad.habitos_publicados` | `unidad_medida` | `varchar(20)` | Sí | — | Unidad de medida. |
| `comunidad.habitos_publicados` | `dias_semana` | `integer[]` | Sí | — | Días sugeridos (default `{1,2,3,4,5,6,7}`). |
| `comunidad.habitos_publicados` | `likes` | `integer` | Sí | — | Conteo de likes (default `0`). |
| `comunidad.habitos_publicados` | `fechapublicacion` | `date` | No | — | Fecha de publicación (default `CURRENT_DATE`). |
| `comunidad.habitos_publicados` | `clones_count` | `integer` | Sí | — | Número de veces clonado (default `0`). |
| `comunidad.quotes` | `id` | `uuid` | No | PK | Identificador de frase motivacional. |
| `comunidad.quotes` | `phrase` | `text` | No | — | Texto de la frase. |
| `comunidad.quotes` | `author` | `text` | Sí | — | Autor de la frase. |
| `comunidad.quotes` | `created_at` | `timestamptz` | Sí | — | Fecha de creación. |
| `comunidad.retos` | `idreto` | `uuid` | No | PK | Identificador del reto comunitario. |
| `comunidad.retos` | `titulo` | `varchar(100)` | No | — | Título del reto. |
| `comunidad.retos` | `descripcion` | `varchar(500)` | No | — | Descripción del reto. |
| `comunidad.retos` | `puntos_recompensa` | `integer` | No | — | Puntos al completar (default `50`). |
| `comunidad.retos` | `icono` | `varchar(50)` | No | — | Ícono del reto (default `'🏆'`). |
| `comunidad.retos` | `fechainicio` | `date` | No | — | Fecha de inicio (default `CURRENT_DATE`). |
| `comunidad.retos` | `fechafin` | `date` | Sí | — | Fecha de finalización. |
| `comunidad.retos` | `estado` | `varchar(20)` | No | — | `Borrador`, `Activo` o `Finalizado` (default `'Activo'`). |
| `comunidad.retos` | `idusuario_creador` | `uuid` | Sí | FK | Creador del reto (`gestion.usuarios`). |
| `comunidad.reto_tareas` | `idtarea` | `uuid` | No | PK | Identificador de tarea asociada al reto. |
| `comunidad.reto_tareas` | `nombre` | `varchar(100)` | No | — | Nombre de la tarea. |
| `comunidad.reto_tareas` | `metrica_objetivo` | `integer` | No | — | Meta numérica de la tarea. |
| `comunidad.reto_tareas` | `unidad_medida` | `varchar(20)` | No | — | Unidad de medida de la tarea. |
| `comunidad.reto_tareas` | `icono` | `varchar(20)` | Sí | — | Ícono de la tarea. |
| `comunidad.reto_tareas` | `idreto` | `uuid` | No | FK | Reto padre (`comunidad.retos`, `ON DELETE CASCADE`). |
| `comunidad.usuario_reto` | `idusuario` | `uuid` | No | PK, FK | Participante (`gestion.usuarios`, `ON DELETE CASCADE`). |
| `comunidad.usuario_reto` | `idreto` | `uuid` | No | PK, FK | Reto (`comunidad.retos`, `ON DELETE CASCADE`). |
| `comunidad.usuario_reto` | `fechainscripcion` | `date` | No | — | Fecha de inscripción (default `CURRENT_DATE`). |
| `comunidad.usuario_reto` | `estado` | `varchar(20)` | No | — | `En Curso`, `Completado` o `Abandonado` (default `'En Curso'`). |
| `comunidad.usuario_tarea_progreso` | `idusuario` | `uuid` | No | PK, FK | Participante (`gestion.usuarios`, `ON DELETE CASCADE`). |
| `comunidad.usuario_tarea_progreso` | `idtarea` | `uuid` | No | PK, FK | Tarea del reto (`comunidad.reto_tareas`, `ON DELETE CASCADE`). |
| `comunidad.usuario_tarea_progreso` | `valor_actual` | `integer` | No | — | Valor acumulado de progreso (default `0`). |
| `comunidad.usuario_tarea_progreso` | `completado` | `boolean` | No | — | Bandera de tarea completada (default `false`). |
| `comunidad.usuario_tarea_progreso` | `ultima_actualizacion` | `timestamp` | No | — | Marca temporal de actualización (default `CURRENT_TIMESTAMP`). |

---

## 6. Documentación de la API

La API REST de `habitapp-api` usa el prefijo global **`/api/v1`** y publica su especificación interactiva **OpenAPI 3.0 / Swagger** en **`/api/docs`** (por ejemplo `http://localhost:4000/api/docs` en entorno local) mediante `SwaggerModule.setup('api/docs', ...)` en `habitapp-api/src/main.ts`. Además, el repositorio incluye los archivos generados `habitapp-api/openapi.yaml` y `habitapp-api/swagger.json`, actualizables con `npm run generate-openapi` (`habitapp-api/scripts/generate-openapi.ts`).

**Tabla 3. Catálogo de endpoints**

*(Nota: los códigos HTTP marcados indican las respuestas declaradas explícitamente con `@ApiResponse` / `@HttpCode` o lanzadas por los controladores, servicios y `ValidationPipe`/`JwtAuthGuard`/`RolesGuard` en el código fuente).*

| Método | Endpoint | Descripción | Rol requerido | Respuestas |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/health` | Verifica que la API esté operativa (`health.controller.ts`). | Público | `200`, `500` |
| `GET` | `/api/v1/health/debug-sentry` | Dispara error intencional para validar Sentry (`health.controller.ts`). | Público | `500` |
| `POST` | `/api/v1/auth/register` | Registra un usuario nuevo y asigna rol por defecto (`auth.controller.ts`, `auth.service.ts`). | Público | `201`, `400` |
| `POST` | `/api/v1/auth/login` | Autentica usuario y emite cookies/tokens JWT (`auth.controller.ts`, `auth.service.ts`). | Público | `200`, `400`, `401`, `403` |
| `POST` | `/api/v1/auth/refresh` | Renueva `access_token` y `refresh_token` usando cookie o body (`auth.controller.ts`). | Público (con refresh token válido) | `200`, `401`, `403` |
| `POST` | `/api/v1/auth/logout` | Limpia cookies de sesión (`access_token`, `refresh_token`) (`auth.controller.ts`). | Autenticado (`JwtAuthGuard`) | `200`, `401` |
| `POST` | `/api/v1/auth/google` | Login/registro federado validando `idToken` de Google (`auth.controller.ts`). | Público | `200`, `401` |
| `POST` | `/api/v1/auth/facebook` | Login/registro federado validando `accessToken` de Facebook (`auth.controller.ts`). | Público | `200`, `400`, `401` |
| `POST` | `/api/v1/auth/reset-password` | Envía correo con token de recuperación (`15m`) (`auth.controller.ts`, `auth.service.ts`). | Público | `200` |
| `PUT` | `/api/v1/auth/update-password` | Actualiza contraseña con token de recuperación (`auth.controller.ts`). | Público (con token de reset) | `200`, `401` |
| `GET` | `/api/v1/admin/users` | Lista todos los perfiles de usuario (soporta `?page=&limit=`) (`admin.controller.ts`). | `administrador` | `200`, `401`, `403`, `500` |
| `PATCH` | `/api/v1/admin/users/:id/status` | Cambia estado de cuenta (`Pendiente`, `Activo`, `Suspendido`) (`admin.controller.ts`). | `administrador` | `200`, `400`, `401`, `403`, `500` |
| `PATCH` | `/api/v1/admin/users/:id/role` | Cambia el rol de otro usuario (`admin.controller.ts`). | `administrador` | `200`, `400`, `401`, `403`, `422`, `500` |
| `DELETE` | `/api/v1/admin/forum/:id` | Elimina un foro y sus comentarios/reacciones en cascada (`admin.controller.ts`). | `administrador` | `200`, `401`, `403`, `404` |
| `DELETE` | `/api/v1/admin/forum/comments/:id` | Elimina un comentario específico del foro (`admin.controller.ts`). | `administrador` | `200`, `401`, `403`, `404` |
| `GET` | `/api/v1/admin/quotes/daily` | Retorna la frase motivacional del día (`quotes.controller.ts`). | Público (sin guard en controlador) | `200` |
| `GET` | `/api/v1/users/me/stats` | Obtiene estadísticas del usuario autenticado (`users.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/me` | Obtiene perfil completo del usuario autenticado (`users.controller.ts`). | Autenticado | `200`, `401`, `403`, `500` |
| `PATCH` | `/api/v1/users/me` | Actualiza datos del perfil propio (`users.controller.ts`). | Autenticado | `200`, `401`, `422`, `500` |
| `POST` | `/api/v1/users/me/avatar` | Sube imagen de avatar (`.png`, `.jpeg`, `.jpg`, `.webp`, máx. 5 MB) (`users.controller.ts`). | Autenticado | `201`, `400`, `401`, `422`, `500` |
| `GET` | `/api/v1/users/me/profile` | Resumen básico de perfil (nombre, foto, puntos) (`users.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/me/points-history` | Historial de puntos del usuario (`?limit=`) (`users.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/me/achievements` | Logros desbloqueados por el usuario (`users.controller.ts`). | Autenticado | `200`, `401` |
| `PATCH` | `/api/v1/users/me/fcm-token` | Registra el token FCM del dispositivo móvil (`users.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/me/trainer` | Obtiene entrenadores vinculados y rutinas asignadas (`users.controller.ts`). | Autenticado | `200`, `401` |
| `POST` | `/api/v1/users/me/trainer/:trainerId` | Vincula al usuario actual con un entrenador (`users.controller.ts`). | Autenticado | `201`, `401` |
| `DELETE` | `/api/v1/users/me/trainer/:trainerId` | Desvincula al usuario actual de un entrenador (`users.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/friends` | Lista los amigos del usuario autenticado (`friends.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/friends/suggestions` | Sugerencias de amigos (`?limit=12`) (`friends.controller.ts`). | Autenticado | `200`, `401` |
| `POST` | `/api/v1/users/friends` | Agrega un amigo por `targetUserId` (`friends.controller.ts`). | Autenticado | `200`, `400`, `401` |
| `POST` | `/api/v1/users/friends/:id/accept` | Aceptar solicitud de amistad — actualmente retorna mensaje stub (`friends.controller.ts`). | Autenticado | `200`, `400`, `401` |
| `POST` | `/api/v1/users/friends/:id/reject` | Rechazar solicitud de amistad — actualmente retorna mensaje stub (`friends.controller.ts`). | Autenticado | `200`, `400`, `401` |
| `DELETE` | `/api/v1/users/friends/:id` | Eliminar un amigo — actualmente retorna mensaje stub (`friends.controller.ts`). | Autenticado | `200`, `400`, `401` |
| `GET` | `/api/v1/users/habits/dashboard` | Hábitos activos con progreso del día (usa `x-timezone-offset`) (`habits.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/habits/categorias` | Lista categorías de hábitos (`habits.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/habits` | Lista hábitos del usuario (filtro opcional `?estado=`) (`habits.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/habits/:id` | Obtiene detalle de un hábito por UUID (`habits.controller.ts`). | Autenticado | `200`, `401`, `403`, `404` |
| `GET` | `/api/v1/users/habits/:id/stats` | Estadísticas completas de un hábito (racha, tasa de éxito) (`habits.controller.ts`). | Autenticado | `200`, `401`, `403`, `404` |
| `POST` | `/api/v1/users/habits` | Crea un nuevo hábito (`habits.controller.ts`). | Autenticado | `201`, `400`, `401` |
| `PATCH` | `/api/v1/users/habits/:id` | Actualiza atributos de un hábito (`habits.controller.ts`). | Autenticado | `200`, `400`, `401`, `403`, `404` |
| `PATCH` | `/api/v1/users/habits/:id/completar` | Marca un hábito como `Completado` (`habits.controller.ts`). | Autenticado | `200`, `401`, `403`, `404` |
| `DELETE` | `/api/v1/users/habits/:id` | Elimina un hábito y sus registros (`habits.controller.ts`). | Autenticado | `200`, `401`, `403`, `404` |
| `GET` | `/api/v1/users/records/historial` | Historial completo de registros del usuario (`records.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/records/habito/:habitoId` | Registros de un hábito específico (`records.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/records/racha/:habitoId` | Racha actual de un hábito (`records.controller.ts`). | Autenticado | `200`, `401` |
| `POST` | `/api/v1/users/records/completar` | Marca un hábito como completado hoy (`records.controller.ts`). | Autenticado | `200`, `400`, `401` |
| `DELETE` | `/api/v1/users/records/desmarcar/:habitoId` | Desmarca un hábito completado hoy (`records.controller.ts`). | Autenticado | `200`, `401` |
| `PATCH` | `/api/v1/users/records/progreso` | Avanza progreso cuantitativo de un hábito hoy (`records.controller.ts`). | Autenticado | `200`, `400`, `401` |
| `GET` | `/api/v1/coach/clients` | Lista clientes asignados al entrenador (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `401`, `403`, `500` |
| `POST` | `/api/v1/coach/routines` | Crea una rutina con hábitos asociados (`coach.controller.ts`). | `entrenador`, `administrador` | `201`, `400`, `401`, `403` |
| `GET` | `/api/v1/coach/routines` | Lista todas las rutinas del entrenador (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `401`, `403` |
| `GET` | `/api/v1/coach/routines/:id` | Obtiene detalle de una rutina (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `401`, `403`, `404` |
| `PATCH` | `/api/v1/coach/routines/:id` | Actualiza una rutina y sus hábitos (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `400`, `401`, `403`, `404` |
| `DELETE` | `/api/v1/coach/routines/:id` | Elimina una rutina (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `401`, `403`, `404` |
| `POST` | `/api/v1/coach/clients/:clientId/routines/:routineId/assign` | Asigna rutina copiando hábitos al cliente (`coach.controller.ts`). | `entrenador`, `administrador` | `201`, `401`, `403`, `404`, `409` |
| `GET` | `/api/v1/coach/clients/:clientId/progress` | Consulta progreso y estadísticas de un cliente (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `401`, `403`, `404` |
| `POST` | `/api/v1/coach/clients/:clientId/recommendation` | Envía recomendación o notificación a un cliente (`coach.controller.ts`). | `entrenador`, `administrador` | `201`, `401`, `403` |
| `GET` | `/api/v1/coach/available-clients` | Lista usuarios disponibles para vincular (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `401`, `403` |
| `POST` | `/api/v1/coach/clients/:clientId/link` | Vincula un cliente al entrenador (`coach.controller.ts`). | `entrenador`, `administrador` | `201`, `401`, `403`, `409` |
| `DELETE` | `/api/v1/coach/clients/:clientId/link` | Desvincula un cliente del entrenador (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `401`, `403` |
| `GET` | `/api/v1/coach/clients/:clientId/recommendations` | Historial de recomendaciones enviadas a un cliente (`coach.controller.ts`). | `entrenador`, `administrador` | `200`, `401`, `403` |
| `GET` | `/api/v1/users/community/stats` | Estadísticas generales de comunidad (`community.controller.ts`). | Público | `200` |
| `GET` | `/api/v1/users/community/foros` | Lista foros/temas de discusión (`community.controller.ts`). | Público | `200` |
| `GET` | `/api/v1/users/community/foros/:id` | Obtiene detalle de un foro (`community.controller.ts`). | Público | `200` |
| `GET` | `/api/v1/users/community/foros/:id/comentarios` | Lista comentarios de un foro (`community.controller.ts`). | Público | `200` |
| `POST` | `/api/v1/users/community/foros` | Crea un foro nuevo (`community.controller.ts`). | Autenticado | `201`, `401` |
| `POST` | `/api/v1/users/community/upload-image` | Sube imagen para foro o comentario (`.png`, `.jpeg`, `.jpg`, `.webp`, máx. 5 MB) (`community.controller.ts`). | Autenticado | `201`, `401`, `422` |
| `PUT` | `/api/v1/users/community/foros/:id` | Actualiza un foro existente (`community.controller.ts`). | Autenticado | `200`, `401` |
| `DELETE` | `/api/v1/users/community/foros/:id` | Elimina un foro propio (`community.controller.ts`). | Autenticado | `200`, `401` |
| `POST` | `/api/v1/users/community/foros/:id/comentarios` | Agrega comentario o respuesta (`community.controller.ts`). | Autenticado | `201`, `401` |
| `PUT` | `/api/v1/users/community/comentarios/:id` | Edita comentario propio (`community.controller.ts`). | Autenticado | `200`, `401` |
| `DELETE` | `/api/v1/users/community/comentarios/:id` | Elimina comentario propio (`community.controller.ts`). | Autenticado | `200`, `401` |
| `POST` | `/api/v1/users/community/:targetType/:id/reacciones` | Agrega reacción a `comentario`, `articulo` o `foro` (`community.controller.ts`). | Autenticado | `201`, `401` |
| `GET` | `/api/v1/users/community/retos` | Lista retos disponibles (`community.controller.ts`). | Público | `200` |
| `POST` | `/api/v1/users/community/retos` | Crea un nuevo reto comunitario (`community.controller.ts`). | Autenticado | `201`, `401` |
| `POST` | `/api/v1/users/community/retos/:id/unirse` | Inscribe al usuario en un reto (`community.controller.ts`). | Autenticado | `201`, `401` |
| `POST` | `/api/v1/users/community/retos/:id/salir` | Abandona un reto (`community.controller.ts`). | Autenticado | `200`, `401` |
| `POST` | `/api/v1/users/community/retos/:id/checkin` | Registra avance diario en un reto (`community.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/users/community/especialistas` | Directorio de especialistas/entrenadores (`community.controller.ts`). | Público | `200` |
| `GET` | `/api/v1/users/community/articulos` | Lista artículos publicados (`community.controller.ts`). | Público | `200` |
| `GET` | `/api/v1/users/community/habitos` | Lista hábitos compartidos en la comunidad (`community.controller.ts`). | Público | `200` |
| `POST` | `/api/v1/users/community/habitos/:id/clonar` | Clona un hábito compartido a la cuenta del usuario (`community.controller.ts`). | Autenticado | `201`, `401` |
| `POST` | `/api/v1/users/community/habitos/:id/compartir` | Comparte un hábito personal con la comunidad (`community.controller.ts`). | Autenticado | `201`, `401` |
| `DELETE` | `/api/v1/users/community/habitos/:id` | Elimina un hábito compartido de la comunidad (`community.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/notifications` | Últimas 30 notificaciones del usuario (`notifications.controller.ts`). | Autenticado | `200`, `401`, `500` |
| `PATCH` | `/api/v1/notifications/:id/read` | Marca una notificación como leída (`notifications.controller.ts`). | Autenticado | `204`, `401`, `404`, `500` |
| `PATCH` | `/api/v1/notifications/read-all` | Marca todas las notificaciones del usuario como leídas (`notifications.controller.ts`). | Autenticado | `204`, `401`, `500` |
| `GET` | `/api/v1/reports/ranking` | Ranking Top 100 de usuarios activos, cacheado 60s (`reports.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/reports/user/:userId` | Resumen consolidado por período (`week`, `month`, `year`), cacheado 30s (`reports.controller.ts`). | Autenticado | `200`, `401`, `500` |
| `GET` | `/api/v1/reports/user/:userId/habits` | Reporte de hábitos activos con progreso actual, cacheado 30s (`reports.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/v1/reports/user/:userId/comparative` | Reporte comparativo por categoría, cacheado 30s (`reports.controller.ts`). | Autenticado | `200`, `401` |
| `GET` | `/api/health` *(Next.js)* | Health check interno de la aplicación web (`habitapp-web/src/app/api/health/route.ts`). | Público | `200` |
| `GET` | `/api/debug-sentry` *(Next.js)* | Dispara error intencional para validar Sentry en Next.js (`habitapp-web/src/app/api/debug-sentry/route.ts`). | Público | `500` |

---

## 7. Seguridad

* **Autenticación:** Basada en tokens JWT propios firmados mediante `@nestjs/jwt` (`habitapp-api/src/modules/auth/auth.module.ts`, `auth.service.ts`) y validados por `JwtStrategy` (`passport-jwt`) extrayendo el token de la cookie `access_token` o de la cabecera `Authorization: Bearer <token>` (`habitapp-api/src/modules/auth/strategies/jwt.strategy.ts`).
   * **Expiración:** En `login` y `refreshToken`, el `access_token` expira en **`15m`** (`expires_in: 900`) y el `refresh_token` en **`7d`** (`auth.service.ts`). En `handleOAuthLogin` (Google/Facebook), ambos tokens se emiten con `7d` (`auth.service.ts`). Los tokens de restablecimiento de contraseña (`intent: 'reset'`) expiran en **`15m`**.
   * **Cookies:** En web, `access_token` y `refresh_token` se almacenan en cookies `httpOnly`, `sameSite: 'lax'`, `secure: process.env.NODE_ENV === 'production'`, `maxAge` de 7 días en login (2 horas para `access_token` en `/auth/refresh` de `auth.controller.ts`; 7 días en `session-cookies.ts`). El cliente `apiClient` en `habitapp-web/src/lib/api/client.ts` renueva automáticamente ante respuestas `401` mediante `POST /auth/refresh`.
   * **Cuentas suspendidas:** `AuthService.login`, `AuthService.refreshToken` y `UsersService.getProfile` bloquean el acceso con `403 Forbidden` cuando `estado_cuenta === 'Suspendido'`.
* **Autorización:**
   * En backend mediante `JwtAuthGuard` y `RolesGuard` con el decorador `@Roles(...)` (`roles.guard.ts`, `roles.decorator.ts`) sobre los valores de `UserRole` (`usuario`, `entrenador`, `administrador`).
   * En frontend web mediante `habitapp-web/middleware.ts` (verifica presencia de cookie `access_token`), `requireUserStrict()` (`habitapp-web/src/lib/auth/require-user.ts`) y validación de rol en `admin/layout.tsx` y `entrenador/layout.tsx` (pantalla `403: Forbidden`).
* **Manejo de contraseñas:** Hash con `bcrypt` usando factor de costo `10` (`bcrypt.hash(password, 10)` y `bcrypt.compare` en `habitapp-api/src/modules/auth/services/auth.service.ts`).
* **CORS:** Configurado en `habitapp-api/src/main.ts` con `credentials: true`. Permite peticiones sin cabecera `Origin` (clientes nativos/herramientas locales), orígenes definidos en `CORS_ORIGINS` o `FRONTEND_URL` (por defecto `http://localhost:3000`, `3001`, `5173`, `127.0.0.1:3000`, `https://habitapp.io`), y puertos `localhost`/`127.0.0.1` cuando `NODE_ENV !== 'production'`. Rechaza orígenes no autorizados con el error `'Petición bloqueada por política CORS'`.
* **Validación de entradas:**
   * Backend: `ValidationPipe` global con `{ whitelist: true, forbidNonWhitelisted: true, transform: true }` (`habitapp-api/src/main.ts`) respaldado por decoradores `class-validator` en los DTOs (`RegisterDto`, `LoginDto`, `CreateHabitDto`, etc.), `ParseUUIDPipe` en parámetros de ruta y `ParseFilePipeBuilder` (tipos `.png`, `.jpeg`, `.jpg`, `.webp` y tamaño máximo ~5 MB) para carga de imágenes/avatares (`users.controller.ts`, `community.controller.ts`).
   * Frontend web: validación con `zod` (`^4.3.6`) en Server Actions (`habitapp-web/src/actions/`).
* **Cabeceras de seguridad y rate limiting:**
   * `app.use(helmet())` en `habitapp-api/src/main.ts`.
   * `ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }])` y `APP_GUARD` `ThrottlerGuard` en `habitapp-api/src/app.module.ts` (límite de 100 peticiones por minuto).
* **Gestión de secretos:** Mediante variables de entorno (`@nestjs/config`). La clave de firma JWT se resuelve en `habitapp-api/src/modules/auth/jwt-secret.helper.ts` buscando `JWT_SECRET`, `JWT_ACCESS_SECRET` o `SUPABASE_JWT_SECRET` y lanzando excepción al iniciar si ninguna está definida. Los secretos reales nunca deben versionarse en Git (`.gitignore`).
* **Políticas RLS de Supabase:** Definidas en `habitapp-api/supabase/migrations/20261005000005_rls_policies.sql`. Habilitan Row Level Security en tablas de `comunidad`, `gestion` y `seguimiento` (incluyendo remediación `DEF-005` sobre `gestion.usuarios`, `gestion.refresh_tokens`, `seguimiento.habitos`, `seguimiento.registro_habitos`, `seguimiento.rutinas`, `seguimiento.usuario_entrenador`, `seguimiento.usuario_rutina`) apoyándose en `auth.uid()`, `gestion.es_admin()` y `seguimiento.es_entrenador_de(idusuario)`. Dado que el backend se conecta con `SUPABASE_SERVICE_ROLE_KEY`, la capa de repositorios y servicios de NestJS aplica controles adicionales de propiedad y rol antes de operar sobre los datos.

---

## 8. Configuración

Referencia documental: `DS-04 §4`. Como guía equivalente existe `habitapp-api/docs/guias/1-configuracion-local.md`. Las variables de entorno declaradas en `.env.example`, `docker-compose.yml` y el código fuente son:

| Variable | Para qué sirve | Ejemplo ficticio | Componente |
| :--- | :--- | :--- | :--- |
| `PORT` | Puerto HTTP donde escucha el servidor NestJS (`main.ts`). | `4000` | `habitapp-api` |
| `NODE_ENV` | Entorno de ejecución (`development`, `production`, `test`); controla cookies `secure`, CORS local y Sentry. | `development` | `habitapp-api` / `habitapp-web` |
| `FRONTEND_URL` | URL base del frontend web para enlaces en correos de verificación/recuperación y CORS (`mail.service.ts`, `main.ts`). | `http://localhost:3000` | `habitapp-api` |
| `CORS_ORIGINS` | Lista separada por comas de orígenes permitidos en CORS (`main.ts`). | `https://app.ejemplo.com,http://localhost:3000` | `habitapp-api` |
| `SUPABASE_URL` | URL del proyecto Supabase (`supabase.service.ts`, `users.repository.ts`, `community.repository.ts`). | `https://abcdefghijkl.supabase.co` | `habitapp-api` |
| `SUPABASE_SERVICE_ROLE_KEY` | Llave con privilegios de servicio para operar sobre PostgreSQL y Storage desde el backend (`supabase.service.ts`). | `eyJhbGciOi...ejemplo_service_role` | `habitapp-api` |
| `JWT_SECRET` | Secreto principal para firmar/verificar JWT propios (`jwt-secret.helper.ts`). | `clave_jwt_ejemplo_minimo_32_caracteres` | `habitapp-api` |
| `JWT_ACCESS_SECRET` | Secreto alternativo de firma JWT leído por `resolveJwtSecret` y `.env.example`. | `clave_access_ejemplo_32_caracteres` | `habitapp-api` |
| `JWT_REFRESH_SECRET` | Secreto documentado en `.env.example` para refresh tokens. | `clave_refresh_ejemplo_32_caracteres` | `habitapp-api` |
| `SUPABASE_JWT_SECRET` | Tercer fallback en `resolveJwtSecret` y `docker-compose.yml`. | `clave_supabase_jwt_ejemplo_32_chars` | `habitapp-api` |
| `GMAIL_USER` | Cuenta de Gmail usada para envío SMTP transaccional (`smtp-transport.helper.ts`). | `notificaciones@ejemplo.com` | `habitapp-api` |
| `GMAIL_APP_PASSWORD` | Contraseña de aplicación de Gmail para Nodemailer (`smtp-transport.helper.ts`). | `abcd_efgh_ijkl_mnop` | `habitapp-api` |
| `RESEND_API_KEY` | API key de Resend como proveedor de correo (`mail.service.ts`, `email.service.ts`). | `re_ejemplo_api_key_12345` | `habitapp-api` |
| `MAIL_FROM` / `EMAIL_FROM` | Dirección remitente de correos (`mail.service.ts` usa `MAIL_FROM`; `email.service.ts` lee `EMAIL_FROM`). | `no-reply@ejemplo.com` | `habitapp-api` |
| `GOOGLE_CLIENT_ID` | Client ID de OAuth Google para validar `idToken` (`auth.service.ts`). | `1234567890-ejemplo.apps.googleusercontent.com` | `habitapp-api` |
| `GOOGLE_CLIENT_SECRET` / `GOOGLE_CALLBACK_URL` | Credencial y callback declarados en `.env.example` para OAuth Google. | `GOCSPX-ejemplo` / `http://localhost:4000/api/v1/auth/google/callback` | `habitapp-api` |
| `FACEBOOK_APP_ID` / `FACEBOOK_APP_SECRET` / `FACEBOOK_CALLBACK_URL` | Parámetros declarados en `.env.example` para OAuth Facebook. | `1234567890` / `ejemplo_secret` | `habitapp-api` |
| `MICROSOFT_CLIENT_ID` / `MICROSOFT_CLIENT_SECRET` / `MICROSOFT_CALLBACK_URL` | Parámetros declarados en `.env.example` para OAuth Microsoft. | `00000000-0000-0000-0000-000000000000` | `habitapp-api` |
| `REDIS_HOST` / `REDIS_PORT` | Host y puerto de Redis configurados en `docker-compose.yml`. | `redis` / `6379` | `habitapp-api` |
| `SENTRY_DSN` | DSN de Sentry para captura de errores en servidor (`main.ts`, `sentry.server.config.ts`, `sentry.edge.config.ts`). | `https://ejemplo@o0.ingest.sentry.io/0` | `habitapp-api` / `habitapp-web` |
| `NEXT_PUBLIC_API_URL` | URL base del backend NestJS consumida por `apiClient` y componentes web (`client.ts`, `AuthSplitContainer.tsx`). | `http://localhost:4000/api/v1` | `habitapp-web` |
| `NEXT_PUBLIC_SUPABASE_URL` | URL pública de Supabase declarada en `.env.example` y CI del frontend. | `https://abcdefghijkl.supabase.co` | `habitapp-web` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Llave anónima pública de Supabase declarada en `.env.example` y CI del frontend. | `eyJhbGciOi...ejemplo_anon_key` | `habitapp-web` |
| `NEXT_PUBLIC_SENTRY_DSN` | DSN público de Sentry para el navegador (`sentry.client.config.ts`). | `https://ejemplo@o0.ingest.sentry.io/0` | `habitapp-web` |
| `PLAYWRIGHT_TEST_BASE_URL` | URL base usada por Playwright en pruebas E2E (`playwright.config.ts`). | `http://localhost:3000` | `habitapp-web` |
| `API_URL` / `GOOGLE_CLIENT_ID` | URL base del backend (`habitapp-api`) e ID de cliente Web de Google OAuth (`serverClientId`). | `https://habitapp-api-...azurewebsites.net/api/v1` | `habitapp-mobile` |

---

## 9. Pruebas

Comandos reales declarados en `habitapp-api/package.json` y `habitapp-web/package.json`:

```bash
# Backend (habitapp-api/)
npm run test            # Pruebas unitarias con Jest (src/**/*.spec.ts)
npm run test:cov        # Pruebas unitarias con reporte de cobertura en coverage/
npm run test:e2e        # Pruebas E2E (test/*.e2e-spec.ts con ./test/jest-e2e.json)
npm run test:system     # Pruebas de sistema/seguridad (test/system/security-nf.system-spec.ts)

# Web (habitapp-web/)
npm run test            # Pruebas unitarias y de componentes con Jest (src/**/*.spec.ts|tsx)
npm run test:cov        # Pruebas unitarias con cobertura en coverage/
npm run test:integration # Pruebas de integración web-api (./tests/integration/jest-integration.config.cjs)
npm run test:e2e        # Pruebas end-to-end en navegador con Playwright (tests/e2e/*.spec.ts)

# Móvil (HabitAppFrontend/)
# Pruebas unitarias y de widgets en la app móvil Flutter (32 tests)
cd habitapp-mobile && flutter analyze && flutter test --coverage
```

**Tipos de pruebas existentes en el código:**

* **Backend (`habitapp-api`):**
   * **Unitarias (9 archivos `*.spec.ts` en `src/modules/`):** `admin.service.spec.ts`, `auth.service.spec.ts`, `coach.service.spec.ts`, `coach-qa.spec.ts`, `community.service.spec.ts`, `records.repository.spec.ts`, `habits.service.spec.ts`, `notifications.controller.spec.ts`, `notifications.service.spec.ts`. Emplean `@nestjs/testing` y mocks de repositorios (`docs/guias/3-pruebas-unitarias-y-calidad.md`).
   * **E2E (`test/`):** `app.e2e-spec.ts`, `admin.e2e-spec.ts`, `coach.e2e-spec.ts`.
   * **Sistema / Seguridad (`test/system/`):** `security-nf.system-spec.ts`.
   * **Rendimiento (`test/performance/`):** `load-test-pr06.k6.js` (script para k6).
* **Web (`habitapp-web`):**
   * **Unitarias / Componentes (5 archivos `*.spec.ts|tsx` en `src/`):** `ComunidadCards.spec.tsx`, `DashboardWidgets.spec.tsx`, `ReportesAndAdmin.spec.tsx`, `useHabitForm.spec.ts`, `date-utils.spec.ts`. *(Nota técnica:* *`habitapp-web/jest.config.cjs`* *apunta* *`ts-jest`* *a una ruta absoluta Linux* *`/home/kairos/Proyectos/habitapp-api/node_modules/ts-jest`* *y* *`jest`* *no está listado en* *`habitapp-web/package.json`**).*
   * **Integración (`tests/integration/`):** `web-api.integration.spec.ts`.
   * **E2E (`tests/e2e/`):** `auth.setup.ts`, `login.spec.ts`, `habitos.spec.ts`, `perfil.spec.ts` ejecutados con Playwright (`playwright.config.ts`).

---

## 10. Despliegue y CI/CD

Ver documentos `DS-03` (pipeline) y `DS-04` (instalación manual). Como referencia interna existe `habitapp-api/docs/guias/2-despliegue.md`.

Resumen de artefactos reales existentes en el repositorio:

* **Contenerización (`habitapp-api`):**
   * `habitapp-api/Dockerfile`: imagen multi-stage basada en `node:20-alpine`, ejecuta `npm ci --ignore-scripts`, `npm run build`, instala dependencias de producción, corre como usuario no-root `node` y expone el puerto `4000` ejecutando `node dist/main`.
   * `habitapp-api/docker-compose.yml`: orquesta el servicio `api` (puerto `4000`) y `redis` (`redis:7-alpine`, puerto `6379` con volumen `redis_data`).
   * `habitapp-web`: no cuenta con `Dockerfile` ni `docker-compose.yml`.
* **Integración Continua y Despliegue (`.github/workflows/`):**
   * **Backend CI (`habitapp-api/.github/workflows/ci.yml`):** Se ejecuta en `push` y `pull_request` hacia `main` y `develop` sobre `ubuntu-latest` con Node `20`: instala dependencias (`npm ci --ignore-scripts`), ejecuta `npm run lint`, `npm run test` y `npm run build`.
   * **Despliegue Backend (`habitapp-api/.github/workflows/azure-deploy.yml`):** Se ejecuta en `push` a `main` o `workflow_dispatch`; construye con Node `22.x`, empaqueta `release.zip` (excluyendo `.git` y `src/`) y despliega a Azure Web App (`habitapp-api`) usando `AZURE_WEBAPP_PUBLISH_PROFILE`.
   * **Calidad Backend (`habitapp-api/.github/workflows/build.yml`):** Ejecuta análisis estático con `SonarSource/sonarqube-scan-action` en ramas `develop` y `main` usando `SONAR_TOKEN`.
   * **Frontend CI (`habitapp-web/.github/workflows/ci.yml`):** Se ejecuta en `push` y `pull_request` hacia `main` y `develop` con Node `20`: ejecuta `npm ci --ignore-scripts`, `npm run lint`, `npx --no-install tsc --noEmit` y `npm run build`.
* **Migraciones de base de datos:** Versionadas en `habitapp-api/supabase/migrations/` y aplicables con Supabase CLI (`supabase db push`) o SQL Editor de Supabase Cloud (`habitapp-api/README.md`, `habitapp-api/docs/guias/2-despliegue.md`).

---

## 11. Operación y mantenimiento

| Tarea | Frecuencia | Procedimiento |
| :--- | :--- | :--- |
| **Revisión de logs y errores** | Diario | Revisar eventos capturados en Sentry (`@sentry/nestjs` en `habitapp-api/src/main.ts` y `@sentry/nextjs` en `habitapp-web/sentry.*.config.ts`, activos cuando `NODE_ENV === 'production'`), logs de errores/advertencias de NestJS (`logger: ['error', 'warn']` en `main.ts`) y verificar disponibilidad en `GET /api/v1/health` y `GET /api/health`. |
| **Verificación de respaldos** | Semanal | Ver `TR-01`. En Supabase Cloud, validar backups automáticos de PostgreSQL y consistencia de esquemas `gestion`, `seguimiento` y `comunidad`. |
| **Actualización de dependencias** | Mensual | Ejecutar en `habitapp-api/` y `habitapp-web/` el comando `npm outdated` y `npm audit`, y en `habitapp-mobile/` el comando `flutter pub outdated`; actualizar controladamente, regenerar artefactos y validar con `npm run lint`, `npm run test`, `npm run build`, `flutter analyze` y `flutter test`. |
| **Rotación de secretos** | Trimestral | Generar nuevos secretos JWT (`node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` según `habitapp-api/.env.example`), rotar `JWT_SECRET` / `JWT_ACCESS_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, `GMAIL_APP_PASSWORD`, `RESEND_API_KEY` y secretos OAuth en las variables de entorno del proveedor de despliegue (Azure Web App / Vercel / Supabase) y reiniciar los servicios. |

---

## 12. Solución de problemas

Basada en excepciones reales lanzadas por el código fuente y fallas de configuración detectadas:

| Error / síntoma | Causa | Diagnóstico | Solución |
| :--- | :--- | :--- | :--- |
| `Error: JWT_SECRET no configurado en variables de entorno` al arrancar la API | Ninguna de las variables `JWT_SECRET`, `JWT_ACCESS_SECRET` o `SUPABASE_JWT_SECRET` está definida (`jwt-secret.helper.ts`). | Verificar `.env` o variables del entorno de ejecución del servidor backend. | Definir `JWT_SECRET` (o `JWT_ACCESS_SECRET`) con al menos 32 caracteres aleatorios y reiniciar la API. |
| `Error: Supabase credentials are required in environment variables.` | Falta `SUPABASE_URL` o `SUPABASE_SERVICE_ROLE_KEY` en `OnModuleInit` de `SupabaseService` (`supabase.service.ts`). | Revisar configuración de entorno en `habitapp-api`. | Configurar `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` válidas desde el panel de Supabase. |
| `Error: Petición bloqueada por política CORS` | El navegador envía una cabecera `Origin` no incluida en `CORS_ORIGINS` / `FRONTEND_URL` (o `NODE_ENV=production` con origen localhost) (`main.ts`). | Inspeccionar consola de red del navegador y valor de `CORS_ORIGINS` / `FRONTEND_URL` en el servidor API. | Agregar el dominio exacto del frontend a `CORS_ORIGINS` (separado por comas) o `FRONTEND_URL` y reiniciar `habitapp-api`. |
| `401 Unauthorized`: `Autenticación requerida para acceder a este recurso.` o `Refresh token expirado o inválido` | Cookie `access_token` ausente/expirada (15 min), cabecera `Authorization: Bearer` faltante o `refresh_token` expirado (7 días) (`jwt-auth.guard.ts`, `auth.service.ts`). | Verificar si el cliente envía cookies (`credentials: 'include'` / SSR) o header `Bearer`, y probar `POST /api/v1/auth/refresh`. | Renovar token vía `/auth/refresh` (en web `apiClient` lo hace automáticamente) o iniciar sesión nuevamente en `/login`. |
| `403 Forbidden`: `Tu cuenta se encuentra suspendida. Contacta al administrador.` | El campo `estado_cuenta` del usuario en `gestion.usuarios` es `'Suspendido'` (`auth.service.ts`, `users.service.ts`). | Consultar el usuario en el panel `/admin/usuarios` o vía `GET /api/v1/admin/users`. | Un usuario con rol `Administrador` debe reactivar la cuenta con `PATCH /api/v1/admin/users/:id/status` (`estado: "Activo"`). |
| `403 Forbidden`: `No tienes permisos para acceder a este recurso` / pantalla `Acceso Restringido` | El usuario intenta acceder a `/api/v1/admin/*`, `/api/v1/coach/*` o `/admin` / `/entrenador` sin el rol requerido (`roles.guard.ts`, `admin/layout.tsx`, `entrenador/layout.tsx`). | Validar el rol (`nombrerol`) devuelto por `GET /api/v1/users/me`. | Asignar el rol correspondiente (`Entrenador` o `Administrador`) desde el módulo de administración. |
| `422 Unprocessable Entity` al subir avatar o imagen de comunidad | El archivo supera ~5 MB (`5 * 1024 * 1024 + 1` bytes) o no es `.png`, `.jpeg`, `.jpg` ni `.webp` (`users.controller.ts`, `community.controller.ts`). | Revisar extensión, MIME type y tamaño del archivo enviado en el campo `file`. | Comprimir o convertir la imagen a PNG/JPG/WEBP menor o igual a 5 MB y reintentar. |
| `400 Bad Request`: `La fecha de fin debe ser posterior a la fecha de inicio` (o errores de DTO `ValidationPipe`) | Fecha fin menor o igual a fecha inicio (`habits.service.ts`) o envío de campos no permitidos (`forbidNonWhitelisted: true` en `main.ts`). | Revisar el arreglo `message` de la respuesta JSON `400`. | Ajustar `fechaFin > fechaInicio` y enviar únicamente los campos definidos en el DTO correspondiente. |
| `Error de red al conectar con el servidor backend` en `habitapp-web` | El backend `habitapp-api` está detenido o `NEXT_PUBLIC_API_URL` apunta a un host/puerto incorrecto (`client.ts`). | Comprobar `GET <NEXT_PUBLIC_API_URL>/health` desde la máquina del servidor web. | Iniciar `habitapp-api` (`npm run start:dev` o contenedor) y verificar `NEXT_PUBLIC_API_URL`. |
| Correos de recuperación de contraseña no llegan (`MailService`) | `GMAIL_USER` / `GMAIL_APP_PASSWORD` ausentes o inválidos y `RESEND_API_KEY` en modo dummy (`mail.service.ts`, `smtp-transport.helper.ts`). | Revisar logs de `MailService` en consola (`Error Gmail SMTP` o `Error al enviar correo`). | Configurar `GMAIL_USER` + `GMAIL_APP_PASSWORD` válidos o una `RESEND_API_KEY` real con remitente autorizado. |
| Botón de Google Sign-In no visible en `/login` web | El encabezado `Content-Security-Policy` en `next.config.ts` bloqueaba `https://accounts.google.com` o falta `NEXT_PUBLIC_GOOGLE_CLIENT_ID`. | Revisar consola del navegador por errores CSP o variable de entorno ausente. | Verificar `https://accounts.google.com` en `script-src`, `style-src` y `frame-src` de `next.config.ts` y configurar `NEXT_PUBLIC_GOOGLE_CLIENT_ID` en `.env` / Vercel. |

---

## 13. Guía para nuevos desarrolladores

Pasos verificables con los comandos reales del proyecto (`habitapp-api/package.json`, `habitapp-web/package.json`, `habitapp-api/README.md`, `habitapp-web/README.md`):

1. **Clonar los repositorios:**

```bash
git clone https://github.com/CarlosAcosta44/habitapp-api.git
git clone https://github.com/CarlosAcosta44/habitapp-web.git
git clone https://github.com/CarlosAcosta44/habitapp-mobile.git
```

Revisar `habitapp-api/README.md`, `habitapp-web/README.md` y `habitapp-api/docs/README.md` (`CONTRIBUTING.md` no existe en los repositorios).

2. **Configurar variables de entorno:**
   * En `habitapp-api/`: copiar `.env.example` a `.env` y completar `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `JWT_SECRET` (o `JWT_ACCESS_SECRET`), `FRONTEND_URL=http://localhost:3000` y opcionalmente credenciales SMTP/Resend/OAuth.
   * En `habitapp-web/`: copiar `.env.example` a `.env.local` y configurar `NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1` (y las variables `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` si se requieren).
3. **Instalar dependencias (requiere Node.js 20+):**

```bash
cd habitapp-api && npm install
cd ../habitapp-web && npm install
```

*(En Linux/Mac, si `bcrypt` falla en compilación nativa, `habitapp-api/docs/guias/1-configuracion-local.md` indica ejecutar `npm rebuild bcrypt --build-from-source`).*

4. **Aplicar migraciones de base de datos en Supabase:**

Seguir `habitapp-api/README.md` para vincular y empujar las migraciones de `habitapp-api/supabase/migrations/`:

```bash
cd habitapp-api
supabase login
supabase link --project-ref <tu-project-ref>
supabase db push
```

*(Opcionalmente en entornos locales con Docker para API + Redis: `docker compose up -d` desde `habitapp-api/`, verificando antes las variables requeridas en `docker-compose.yml`).*

5. **Ejecutar el sistema en modo desarrollo:**
   * Terminal 1 (Backend en `http://localhost:4000/api/v1` y Swagger en `http://localhost:4000/api/docs`):

```bash
cd habitapp-api
npm run start:dev
```

   * Terminal 2 (Web en `http://localhost:3000`):

```bash
cd habitapp-web
npm run dev
```

6. **Ejecutar verificaciones y pruebas antes del primer cambio:**

```bash
cd habitapp-api
npm run lint
npm run test

cd ../habitapp-web
npm run lint
npx tsc --noEmit
```

7. **Crear rama de trabajo según GitFlow:**

De acuerdo con `habitapp-web/README.md` (y el estándar del paquete documental `GC-01`), crear la rama desde `develop` siguiendo el prefijo correspondiente (`feature/HU-xx` o `feature/<alcance>-<descripcion>`):

```bash
git checkout develop
git pull origin develop
git checkout -b feature/HU-xx
```

Utilizar mensajes de commit bajo la convención **Conventional Commits** (`feat(...)`, `fix(...)`, `docs(...)`, `test(...)`, `chore(...)`).

---

## 14. Glosario

| Término | Definición |
| :--- | :--- |
| **App Router** | Sistema de enrutamiento de Next.js basado en la carpeta `src/app/` con soporte para Server Components, layouts anidados y Server Actions. |
| **CORS** | *Cross-Origin Resource Sharing*; mecanismo de cabeceras HTTP que controla qué orígenes web pueden consumir la API REST (`habitapp-api/src/main.ts`). |
| **DTO** | *Data Transfer Object*; clase TypeScript decorada con `class-validator` y `@nestjs/swagger` para validar y documentar las entradas de la API. |
| **FCM** | *Firebase Cloud Messaging*; servicio de mensajería push cuyo token de dispositivo se guarda en `gestion.usuarios.fcm_token`. |
| **Guard** | Clase NestJS (`CanActivate`) que autoriza o deniega la ejecución de un controlador o ruta antes de llegar al método destino (`JwtAuthGuard`, `RolesGuard`). |
| **Helmet** | Middleware Express que configura cabeceras HTTP de seguridad en la respuesta del servidor (`habitapp-api/src/main.ts`). |
| **JWT** | *JSON Web Token*; token firmado criptográficamente usado para autenticar sesiones sin estado (`access_token` y `refresh_token`). |
| **OpenAPI / Swagger** | Estándar de especificación de APIs REST (`openapi.yaml`, `swagger.json`) publicado de forma interactiva en `/api/docs`. |
| **Result<T>** | Patrón discriminado `{ success: true, data } \| { success: false, error }` usado en `habitapp-web` para propagar errores de forma explícita sin excepciones no controladas. |
| **RLS** | *Row Level Security*; políticas de seguridad a nivel de fila en PostgreSQL/Supabase que restringen lectura y escritura por identidad del usuario (`auth.uid()`) o rol. |
| **Server Action** | Función asíncrona ejecutada en el servidor dentro de Next.js (`'use server'`) invocada directamente desde formularios y componentes de interfaz. |
| **Throttling** | Limitación de tasa de peticiones por intervalo de tiempo (`ThrottlerModule`: 100 peticiones/60s) para proteger la API frente a abuso o saturación. |
