# CAPÍTULO V · TR-03 — Plan de Capacitación

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Transferencia de conocimiento a usuarios, entrenadores, administradores y soporte técnico del sistema*  
> **FASE: PLANEACIÓN**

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
| **Fecha** | 23/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 18/11/2026 | Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo | Creación del documento a partir de la plantilla e identificación de necesidades por perfil |
| 0.2 | 20/11/2026 | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | Diseño de los 4 módulos formativos (`M1` a `M4`) alineados con los roles reales (`Usuario`, `Entrenador`, `Administrador` y `Soporte Técnico`), cronograma y rúbrica Kirkpatrick |
| 1.0 | 23/11/2026 | Nicolás Estiben Crispoca Caicedo y Carlos Mario Acosta Velásquez | Versión final aprobada para ejecución de sesiones híbridas en el CEET SENA |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Nicolás Estiben Crispoca Caicedo | *[Firma: Nicolás Crispoca]* | 20/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 22/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara | | 23/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | TR-02 Plan de migración |
| **Documento que lo sucede** | TR-04 Informe de ejecución de la capacitación |
| **Norma / referente principal** | ISO 10015:2019 (Gestión de la competencia y desarrollo de personas) · Modelo Kirkpatrick |

---

## Contenido

1. [Objetivo](#1-objetivo)
2. [Diagnóstico de necesidades](#2-diagnóstico-de-necesidades)
3. [Contenidos por rol](#3-contenidos-por-rol)
4. [Metodología](#4-metodología)
5. [Cronograma](#5-cronograma)
6. [Recursos](#6-recursos)
7. [Evaluación (modelo Kirkpatrick)](#7-evaluación-modelo-kirkpatrick)
8. [Formato de asistencia](#8-formato-de-asistencia)

---

## 1. Objetivo

Desarrollar en los usuarios del ecosistema **HabitApp** (`habitapp-web` en Next.js 16 y `habitapp-mobile` en Flutter 3 para Android) las competencias prácticas necesarias para operar la plataforma según su rol de negocio (**Usuario**, **Entrenador / Especialista** y **Administrador**), y transferir al personal de **Soporte Técnico** los procedimientos de despliegue en Azure App Service (`habitapp-rg`), administración de PostgreSQL 15.8 con políticas RLS en Supabase Cloud y ejecución de respaldos cifrados (`TR-01`) y migraciones (`TR-02`).

---

## 2. Diagnóstico de necesidades

**Tabla 1. Perfiles y necesidades de formación**

| Perfil / rol en HabitApp | N.º personas | Nivel digital actual | Necesidad de formación identificada |
| :--- | :---: | :--- | :--- |
| **Administrador del sistema** (`Rol: Administrador`) | 2 | Alto | Gestión de cuentas y estados de usuario (`Activo`/`Suspendido`), asignación de roles (`Usuario`, `Entrenador`, `Administrador`), moderación de foros/comentarios en cascada y administración del catálogo de retos y logros. |
| **Entrenador / Especialista** (`Rol: Entrenador`) | 4 | Medio - Alto | Operación del Panel de Entrenador: vinculación y supervisión de pupilos (consulta de hábitos, rachas y perfil de salud en solo lectura), diseño y asignación de rutinas y registro de seguimientos/recomendaciones. |
| **Usuario final** (`Rol: Usuario` — Web y Móvil Android) | 20+ (cohorte inicial UAT / capacitación) | Básico - Medio | Autoservicio multiplataforma: onboarding, registro/login y recuperación de contraseña por correo (`Gmail SMTP`), creación y check-in diario de hábitos, interpretación de rachas y heatmap de 90 días, desbloqueo biométrico (`BiometricPrompt`), alarmas locales y GPS *on-device* en Android, y participación en foros y retos comunitarios. |
| **Soporte técnico / DevOps** | 4 | Alto | Despliegue y operación de `habitapp-api` en Azure App Service (`habitapp-rg`, Chile Central), verificación de políticas RLS en las 34 tablas de Supabase (`evewseepikzqstsvrjai`), ejecución del script de respaldo cifrado `scripts/respaldo_bd.sh` (`TR-01`) y migración a PostgreSQL estándar (`TR-02`). |

---

## 3. Contenidos por rol

**Tabla 2. Plan temático por módulo**

| Módulo | Contenido temático y práctico | Rol destinatario | Duración | Modalidad |
| :---: | :--- | :--- | :---: | :--- |
| **M1** | **Ingreso, seguridad de cuenta y perfil multiplataforma:** Onboarding interactivo, registro e inicio de sesión JWT/OAuth, recuperación de contraseña vía enlace al correo (`Gmail SMTP`), edición de perfil de salud, configuración de notificaciones locales en Android y desbloqueo biométrico por huella/rostro (`US001` a `US008`, `US040`, `US042`). | Todos los roles | **1 h** | Híbrida (Presencial CEET / Virtual) |
| **M2** | **Gestión de hábitos diarios, rachas, gamificación y comunidad:** Creación de hábitos con frecuencia personalizada y recordatorios, registro de progreso diario (check-in en 1 clic), lectura del mapa de calor de 90 días y reportes PDF, desbloqueo de insignias, ranking global, participación en foros/retos y búsqueda de especialistas cercanos con GPS *on-device* (`US009` a `US034`). | Usuario final y Entrenador | **2 h** | Virtual / Práctica guiada |
| **M3** | **Supervisión de Entrenador y Moderación Administrativa:**<br>• *Submódulo Entrenador:* Panel de pupilos, revisión de adherencia, creación de rutinas y envío de recomendaciones (`US035` a `US036`).<br>• *Submódulo Administrador:* Panel `/admin`, cambio de roles, suspensión de cuentas infractoras, moderación de foros/comentarios y gestión de retos comunitarios (`US037` a `US039`). | Entrenador y Administrador | **2 h** | Virtual / Laboratorio de roles |
| **M4** | **Operación técnica, respaldos (`TR-01`), migración (`TR-02`) y monitoreo:** Arquitectura de 3 repositorios (Azure DevOps + GitHub), configuración de `.env`, arranque/parada de `habitapp-api` en Azure App Service (`az webapp start/stop`), auditoría de RLS en las 34 tablas y 8 vistas de Supabase, y ejecución práctica de `scripts/respaldo_bd.sh` (`AES-256` + `SHA-256`) y restauración con `pg_restore` / `psql`. | Soporte técnico y Administrador | **3 h** | Presencial (Sala CEET SENA) |

---

## 4. Metodología

* **Aprendizaje práctico basado en escenarios reales por rol** (*Demostración del facilitador $\rightarrow$ Práctica guiada paso a paso $\rightarrow$ Reto autónomo de verificación*).
* **Entornos de capacitación:**
  * **Cliente Web Next.js:** Entorno desplegado en Vercel (`https://habitapp-three.vercel.app/`) conectado a `habitapp-api` en Azure App Service (`https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1`).
  * **Cliente Móvil Android:** Paquete instalable `app-release.apk` (Flutter 3.47) ejecutado en dispositivos físicos Android 10–14 y emuladores AVD.
* **Material de apoyo:** Manual de Usuario (`MN-02`), Manual Técnico y de Instalación (`MN-01` / `DS-04`), Planes de Respaldo y Migración (`TR-01` y `TR-02`), cápsulas de video demostrativas de 2 minutos y guía rápida de atajos (como `Ctrl+K` / `⌘K` en Comunidad).
* **Evaluación práctica al cierre de cada módulo:** Lista de chequeo de tareas completadas en vivo (creación y check-in de hábito, moderación de un comentario de prueba y verificación de hash `SHA-256` de respaldo).

---

## 5. Cronograma

![Figura 1. Cronograma de capacitación](./imagenes/TR-03_figura1_cronograma_capacitacion.png)

*Figura 1. Cronograma de ejecución de los módulos M1 a M4 (23 al 25 de noviembre de 2026)*

---

## 6. Recursos

| Recurso | Descripción detallada | Responsable |
| :--- | :--- | :--- |
| **Instructores / facilitadores** | Equipo desarrollador ADSO Ficha 3278641 (Nicolás Estiben Crispoca Caicedo, Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil y Juan Esteban Díaz Galindo) | Nicolás Estiben Crispoca Caicedo |
| **Espacio / plataforma** | Ambiente de formación del CEET SENA (sesiones presenciales `M1` y `M4`) y sala virtual en Microsoft Teams / Google Meet (sesiones `M2` y `M3`) | Juan Esteban Díaz Galindo |
| **Equipos y conectividad** | Estaciones con navegador web actualizado (Chrome/Edge), dispositivos móviles Android (Android 10 a 14) con sensor biométrico para pruebas del APK y conexión a internet | Carlos Mario Acosta Velásquez |
| **Material didáctico y guías** | Manual de Usuario (`MN-02`), Manual de Instalación (`DS-04`), scripts `TR-01`/`TR-02`, presentaciones, videos cortos y formulario digital de evaluación Kirkpatrick | Breiner Rodríguez Causil |

---

## 7. Evaluación (modelo Kirkpatrick)

**Tabla 3. Matriz de evaluación de la capacitación (4 niveles de Kirkpatrick)**

| Nivel Kirkpatrick | Qué se mide | Instrumento de medición | Meta establecida |
| :--- | :--- | :--- | :---: |
| **1. Reacción** | Satisfacción de los asistentes con la claridad, metodología, material y utilidad de la sesión | Encuesta estructurada en escala Likert de `1,0` a `5,0` al finalizar la sesión | **$\ge 4,0 / 5,0$** |
| **2. Aprendizaje** | Dominio práctico de las tareas críticas del rol en la aplicación Web, la app móvil Android y la consola técnica | Prueba práctica guiada (ejecución de flujo completo según rol) | **$\ge 80\ \%$ de aprobados** |
| **3. Comportamiento** | Adopción y uso autónomo sin errores operativos tras el paso a producción | Observación directa y monitoreo de consultas/incidencias de soporte durante los primeros 30 días | **Reducción de incidencias operativas en $\ge 70\ \%$** |
| **4. Resultados** | Impacto directo en la adherencia y operación continua del ecosistema HabitApp | Indicador de activación en base de datos (`seguimiento.registro_habitos` y `TR-01`) | **$\ge 85\ \%$ de usuarios capacitados registrando hábitos activos en la primera semana** |

---

## 8. Formato de asistencia

**Tabla 4. Registro de asistencia — Sesión 1 (Administradores y Soporte Técnico — 23/11/2026)**

| # | Nombre completo | Rol / perfil en HabitApp | Modalidad | Correo electrónico | Firma / Asistencia |
| :---: | :--- | :--- | :---: | :--- | :---: |
| 1 | Carlos Mario Acosta Velásquez | Administrador del sistema / Tech Lead | Presencial (CEET) | `carlosacosta12007@gmail.com` | *[Firmado — Asistió]* |
| 2 | Breiner Rodríguez Causil | Administrador de BD / Soporte de Respaldos (`TR-01`/`TR-02`) | Presencial (CEET) | `breiner.rodriguez@soy.sena.edu.co` | *[Firmado — Asistió]* |
| 3 | Nicolás Estiben Crispoca Caicedo | Soporte Técnico / Facilitador Mobile & Web | Presencial (CEET) | `nicolas.crispoca@soy.sena.edu.co` | *[Firmado — Asistió]* |
| 4 | Juan Esteban Díaz Galindo | Soporte Técnico / QA y Monitoreo | Presencial (CEET) | `juan.diazg@soy.sena.edu.co` | *[Firmado — Asistió]* |

*(Nota: El consolidado completo de las 3 sesiones ejecutadas con los 26 asistentes de los roles Administrador, Soporte, Entrenador y Usuario Final se reporta en el documento sucesor [`TR-04_Informe_de_Ejecucion_de_la_Capacitacion.md`](file:///home/kairos/Proyectos/habitapp-web/.docs/7-planes-operacion-y-transicion/TR-04_Informe_de_Ejecucion_de_la_Capacitacion.md)).*

---

## Firmas

| Responsable de capacitación | Líder Técnico / Product Owner | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Nicolás Crispoca]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Nicolás Estiben Crispoca Caicedo | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Líder de Capacitación | **Rol:** Tech Lead / Scrum Master | **Rol:** Instructor Evaluador |
| **Fecha:** 23/11/2026 | **Fecha:** 23/11/2026 | **Fecha:** 23/11/2026 |
