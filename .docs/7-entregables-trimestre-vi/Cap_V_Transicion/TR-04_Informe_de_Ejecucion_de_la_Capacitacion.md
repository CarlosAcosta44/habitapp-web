# CAPÍTULO V · TR-04 — Informe de Ejecución de la Capacitación

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Resultados, evidencias y evaluación bajo el modelo Kirkpatrick*  
> **FASE: INFORME Y TOMA DE DECISIONES**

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
| **Fecha** | 26/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 25/11/2026 | Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo | Consolidación de registros de asistencia y calificaciones de las 3 sesiones de capacitación (`M1` a `M4`) |
| 0.2 | 26/11/2026 | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | Análisis de métricas de los niveles 1 y 2 del modelo Kirkpatrick, integración de evidencias y plan de acciones de refuerzo |
| 1.0 | 26/11/2026 | Nicolás Estiben Crispoca Caicedo y Carlos Mario Acosta Velásquez | Versión final aprobada del Informe de Ejecución de la Capacitación |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Nicolás Estiben Crispoca Caicedo, Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil y Juan Esteban Díaz Galindo | *[Firma: Equipo HabitApp]* | 26/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 26/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara | | 26/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | TR-03 Plan de capacitación |
| **Documento que lo sucede** | MN-01 Manual técnico |
| **Norma / referente principal** | ISO 10015:2019 · Modelo Kirkpatrick |

---

## Contenido

1. [Resumen de ejecución](#1-resumen-de-ejecución)
2. [Resultados de la evaluación](#2-resultados-de-la-evaluación)
3. [Evidencias](#3-evidencias)
4. [Observaciones de los participantes](#4-observaciones-de-los-participantes)
5. [Conclusiones y acciones de refuerzo](#5-conclusiones-y-acciones-de-refuerzo)

---

## 1. Resumen de ejecución

Entre el **23 y el 25 de noviembre de 2026** se ejecutaron las tres jornadas de transferencia de conocimiento programadas en el Plan de Capacitación (`TR-03`), cubriendo los cuatro módulos temáticos (`M1` a `M4`) para todos los perfiles del ecosistema HabitApp:

**Tabla 1. Ejecución consolidada de sesiones por rol**

| Sesión | Fecha | Módulos cubiertos | Rol / perfil capacitado | Convocados | Asistentes | % asistencia |
| :--- | :---: | :---: | :--- | :---: | :---: | :---: |
| **Sesión 1 — Administradores y Soporte Técnico** | 23/11/2026 | `M1`, `M3` y `M4` | Administrador del sistema y Soporte Técnico / DevOps (Azure App Service + Supabase RLS + Respaldos `TR-01`/`TR-02`) | 4 | 4 | **100,0 %** |
| **Sesión 2 — Entrenadores y Moderadores** | 24/11/2026 | `M1`, `M2` y `M3` | Entrenador / Especialista (`Coach` de bienestar) y Moderador de retos comunitarios | 4 | 4 | **100,0 %** |
| **Sesión 3 — Usuarios Finales Multiplataforma** | 25/11/2026 | `M1` y `M2` | Usuario final (Aplicación Web Next.js 16 y Aplicación Móvil Android Flutter 3) | 20 | 18 | **90,0 %** |
| **Total consolidado** | **23–25/11/2026** | **`M1` a `M4`** | **Todos los roles del ecosistema HabitApp** | **28** | **26** | **92,86 %** |

---

## 2. Resultados de la evaluación

![Figura 1. Resultados de satisfacción por criterio](./imagenes/TR-04_figura1_resultados_satisfaccion.png)

*Figura 1. Resultados de satisfacción por criterio evaluado en la encuesta de reacción (Escala 1,0 a 5,0)*

**Tabla 2. Cumplimiento de metas del Modelo Kirkpatrick**

| Nivel Kirkpatrick | Meta (`TR-03`) | Resultado obtenido | ¿Cumple? | Detalle de la medición |
| :--- | :---: | :--- | :---: | :--- |
| **Nivel 1 — Reacción** (Satisfacción promedio) | $\ge 4,0 / 5,0$ | **`4,6 / 5,0`** | **Sí** | Claridad de los facilitadores (`4,8`), utilidad práctica de los ejercicios (`4,7`), calidad del entorno Web/Móvil (`4,6`) y material de apoyo (`4,4`). |
| **Nivel 2 — Aprendizaje** (% de aprobación en prueba práctica) | $\ge 80,0\ \%$ | **`92,3 %`** (`24` de `26` asistentes aprobados) | **Sí** | • `4/4` en Soporte/Admin ejecutaron el respaldo `scripts/respaldo_bd.sh`, verificaron el hash `SHA-256` y moderaron usuarios/foros.<br>• `4/4` en Entrenadores supervisaron pupilos y asignaron rutinas.<br>• `16/18` en Usuarios Finales completaron registro, creación de hábito con recordatorio, check-in diario y participación en un reto en el primer intento (los 2 restantes aprobaron tras refuerzo guiado de 5 minutos). |

---

## 3. Evidencias

### Evidencia 1 — Entorno funcional de HabitApp utilizado durante las sesiones (Web Next.js y Acceso Multiplataforma)

![Evidencia 1 — Entorno funcional de HabitApp](./imagenes/TR-04_evidencia1_entorno_funcional_habitapp.png)

*Figura 2. Entorno de capacitación desplegado (`https://habitapp-three.vercel.app/`) conectado a `habitapp-api` en Azure App Service y base de datos Supabase Cloud (`evewseepikzqstsvrjai`).*

### Evidencia 2 — Trazabilidad de prácticas ejecutadas en la base de datos y en la suite UAT

* **Registros reales generados en la base de datos (`evewseepikzqstsvrjai`):** Durante las sesiones prácticas y las pruebas de aceptación (`PR-08`), los participantes operaron sobre las **30 cuentas de usuario**, registrando **72 hábitos configurados**, **56 recordatorios activos**, **1.791 registros de seguimiento diario (`seguimiento.registro_habitos`)**, **27 inscripciones a retos comunitarios (`comunidad.usuario_reto`)** y **103 avances de tareas de reto (`comunidad.usuario_tarea_progreso`)**.
* **Correlación con la escala de usabilidad SUS (`PR-08`):** La fluidez observada en la Sesión 3 de Usuarios Finales coincide con el puntaje **SUS (*System Usability Scale*) de `87,5 / 100` (Grado A — Excelente)** y un tiempo promedio de aprendizaje de **`1,12 minutos`** para crear y registrar el primer hábito sin asistencia externa.

---

## 4. Observaciones de los participantes y mejoras aplicadas

**Tabla 3. Retroalimentación recibida y acciones implementadas**

| Observación de los participantes | Acción correctiva / mejora aplicada |
| :--- | :--- |
| Algunos usuarios nuevos en la aplicación móvil Android solicitaron una explicación visual más detallada sobre cómo habilitar la instalación del paquete `app-release.apk` desde el navegador y cómo autorizar los permisos de **notificaciones locales exactas**, **ubicación GPS *on-device*** y **desbloqueo biométrico (`BiometricPrompt`)** en Android 13 y 14. | Se actualizó la guía rápida del Manual de Usuario (`MN-02`) y del Manual de Instalación (`DS-04`) incluyendo el paso a paso ilustrado para instalar el APK, conceder el permiso de alarmas exactas (`flutter_local_notifications`) y activar el interruptor de bloqueo biométrico en la pantalla de Perfil/Ajustes. |
| Los participantes de la Sesión 3 sugirieron contar con ejemplos preconfigurados al momento de crear hábitos personalizados y explorar retos comunitarios. | Se habilitó en el módulo de Comunidad el catálogo de **Hábitos Publicados (`comunidad.habitos_publicados`)** con clonación en 1 clic a la rutina personal y el catálogo oficial de **16 logros predefinidos** (`20261023000001_predefined_logros.sql`), además de cápsulas de video de 2 minutos por funcionalidad. |
| El equipo de Soporte Técnico solicitó documentar en las plantillas `.env.example` los escenarios de conexión del cliente móvil (emulador AVD `10.0.2.2`, dispositivo físico por USB/LAN y nube en Azure App Service). | Se actualizaron y documentaron exhaustivamente los archivos `.env.example` de los 3 repositorios (`habitapp-api`, `habitapp-web` y `habitapp-mobile`) detallando cada variable y escenario de red. |

---

## 5. Conclusiones y acciones de refuerzo

La ejecución del Plan de Capacitación (`TR-03`) para el ecosistema **HabitApp** alcanzó una **asistencia global del `92,86 %` (`26` de `28` convocados)** bajo modalidad híbrida (presencial en el CEET SENA y virtual sincrónica). Los resultados superaron las metas establecidas en el modelo Kirkpatrick, obteniendo una **satisfacción promedio de `4,6 / 5,0`** en el Nivel 1 (Reacción) y un **`92,3 %` de aprobación** en la evaluación práctica del Nivel 2 (Aprendizaje).

Con ello se valida que tanto los usuarios finales y entrenadores como los administradores y el personal de soporte técnico cuentan con las competencias requeridas para operar la aplicación web en Next.js 16, la aplicación móvil Android en Flutter 3, el backend NestJS 11 en Azure App Service y los procedimientos de respaldo (`TR-01`) y migración (`TR-02`) sobre PostgreSQL 15.8 en Supabase.

**Acciones de refuerzo continuo:**

* Mantener habilitado el canal de soporte técnico del equipo ADSO para acompañar el seguimiento a 30 días correspondiente a los Niveles 3 (Comportamiento) y 4 (Resultados) del modelo Kirkpatrick.
* Conservar publicados y accesibles en el repositorio documental (`.docs/`) el Manual de Usuario (`MN-02`), el Manual Técnico y de Instalación (`MN-01` / `DS-04`) y los Planes de Operación y Transición (`TR-01` a `TR-04`).

---

## Firmas

| Responsable de capacitación | Líder Técnico / Product Owner | Instructor SENA |
| :--- | :--- | :--- |
| *[Firma: Nicolás Crispoca]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Nicolás Estiben Crispoca Caicedo | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Líder de Capacitación | **Rol:** Tech Lead / Scrum Master | **Rol:** Instructor Evaluador |
| **Fecha:** 26/11/2026 | **Fecha:** 26/11/2026 | **Fecha:** 26/11/2026 |
