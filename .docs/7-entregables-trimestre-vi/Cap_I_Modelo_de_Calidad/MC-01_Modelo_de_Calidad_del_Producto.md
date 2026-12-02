![Logo SENA](./imagenes/logo_sena.png)

# CAPÍTULO I · MC-01 — Modelo de Calidad del Producto de Software

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Basado en ISO/IEC 25010:2023, ISO/IEC 25023 e ISO/IEC 25040*  
> **FASE: PLANEACIÓN Y EVALUACIÓN CONSOLIDADA**

---

## Ficha del documento

| Campo | Valor |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — plataforma de seguimiento de hábitos, gamificación y comunidad (API NestJS v1.4.0 + app móvil Flutter v1.0.0 + web Next.js v1.2.0) |
| **Ficha** | 3278641 |
| **Equipo / Autores** | Carlos Mario Acosta Velásquez<br>Breiner Rodríguez Causil<br>Nicolás Estiben Crispoca Caicedo<br>Juan Esteban Díaz Galindo |
| **Instructor(es)** | Víctor Cortés · Javier Yara · Zaida Ojeda |
| **Criterio de evaluación** | Trimestre 6 — En el proyecto se evidencia algún modelo de calidad. |
| **Versión del documento** | 1.0 |
| **Fecha** | 28/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 28/10/2026 | Juan Esteban Díaz Galindo | Creación del documento a partir de la plantilla |
| 0.2 | 12/11/2026 | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | Alineación de las 9 características ISO/IEC 25010:2023 (incluyendo Seguridad Operacional / *Safety*), pesos ponderados y umbrales ISO/IEC 25023 para las 42 HU |
| 1.0 | 28/11/2026 | Carlos Mario Acosta Velásquez, Juan Esteban Díaz Galindo, Breiner Rodríguez Causil y Nicolás Estiben Crispoca Caicedo | Integración del Índice Global de Calidad medido (`98,33 %`), articulación con los anexos oficiales (`Plantilla Excel/MD ISO 25010`, `MC-02` y `PR-03`) y versión final aprobada |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Juan Esteban Díaz Galindo y Carlos Mario Acosta Velásquez | *[Firma: Equipo HabitApp]* | 12/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 28/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara / Zaida Ojeda | | 28/11/2026 |

### Ubicación en el paquete documental y Anexos del Entregable

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | Ninguno — es el documento rector del paquete documental |
| **Documento que lo sucede** | [`MC-02_Matriz_de_Verificacion_de_Calidad.md`](./MC-02_Matriz_de_Verificacion_de_Calidad.md) |
| **Anexos oficiales de este entregable** | 1. **Anexo 1 (Plantilla Excel / Matriz de Evaluación ISO/IEC 25010 y Banco de 35 Preguntas):** [`plantilla_evaluacion_iso_25010_habitapp.md`](./plantilla_evaluacion_iso_25010_habitapp.md)<br>2. **Anexo 2 (Matriz de Verificación y RACI):** [`MC-02_Matriz_de_Verificacion_de_Calidad.md`](./MC-02_Matriz_de_Verificacion_de_Calidad.md)<br>3. **Anexo 3 (Evidencia de Análisis Estático y SonarQube Cloud):** [`PR-03 Informe de Análisis Estático de Código.md`](../Cap_III_Pruebas/PR-03%20Informe%20de%20An%C3%A1lisis%20Est%C3%A1tico%20de%20C%C3%B3digo.md) |
| **Norma / referente principal** | ISO/IEC 25010:2023 (SQuaRE) · ISO/IEC 25023:2016 · ISO/IEC 25040:2024 · ISO/IEC/IEEE 12207:2017 |

---

## Contenido

1. [Introducción](#1-introducción)
   * [1.1 Propósito](#11-propósito)
   * [1.2 Alcance](#12-alcance)
   * [1.3 Diferencia entre calidad de producto y calidad de proceso](#13-diferencia-entre-calidad-de-producto-y-calidad-de-proceso)
   * [1.4 Referencias normativas](#14-referencias-normativas)
2. [Contexto del sistema](#2-contexto-del-sistema)
3. [Modelo de calidad adoptado: ISO/IEC 25010:2023](#3-modelo-de-calidad-adoptado-isoiec-250102023)
   * [3.1 Priorización de las 9 características](#31-priorización-de-las-9-características)
4. [Especificación de métricas, fórmulas y umbrales (ISO/IEC 25023)](#4-especificación-de-métricas-fórmulas-y-umbrales-isoiec-25023)
5. [Modelo de evaluación, agregación y resultados consolidados](#5-modelo-de-evaluación-agregación-y-resultados-consolidados)
6. [Proceso de evaluación (ISO/IEC 25040) y puntos de control](#6-proceso-de-evaluación-isoiec-25040-y-puntos-de-control)
7. [Roles y responsabilidades de calidad](#7-roles-y-responsabilidades-de-calidad)
8. [Definición de Terminado (DoD) alineada al modelo](#8-definición-de-terminado-dod-alineada-al-modelo)
9. [Control de cambios del modelo](#9-control-de-cambios-del-modelo)
10. [Firmas](#10-firmas)

---

## 1. Introducción

### 1.1 Propósito

Este documento define el **Modelo de Calidad del Producto de Software** que el equipo desarrollador adopta para el ecosistema **HabitApp**: las **9 características de calidad de la norma ISO/IEC 25010:2023** priorizadas y desglosadas en sus subcaracterísticas, las métricas cuantitativas de **ISO/IEC 25023** con que se miden, los umbrales obligatorios de aceptación y los puntos de control (*quality gates*) a lo largo del ciclo de vida del desarrollo. Constituye el documento rector del paquete documental del Trimestre VI: el análisis estático (`PR-03`), las pruebas dinámicas (`PR-01` a `PR-09`), la arquitectura de despliegue (`DS-01` a `DS-04`) y los planes de respaldo y migración (`TR-01` y `TR-02`) se evalúan directamente contra los criterios aquí establecidos.

### 1.2 Alcance

El modelo de calidad aplica de forma integral a los cuatro componentes productivos del ecosistema **HabitApp**:
1. **Backend API REST (`habitapp-api v1.4.0`):** Desarrollado en NestJS 11 sobre Node.js 22 LTS y desplegado en **Microsoft Azure App Service** (grupo de recursos `habitapp-rg`, región Chile Central).
2. **Aplicación Web Frontend (`habitapp-web v1.2.0`):** Desarrollada en Next.js 16 (App Router + Turbopack), React 19 y Tailwind CSS en arquitectura limpia de 4 capas, desplegada en **Vercel Cloud** (`https://habitapp-three.vercel.app/`).
3. **Aplicación Móvil Nativa (`habitapp-mobile v1.0.0`):** Desarrollada en Flutter 3.47.0 con Riverpod, `DioClient`, desbloqueo biométrico (`BiometricPrompt`), geolocalización GPS *on-device* y notificaciones locales para **Android 10 a 14 (`app-release.apk`)**.
4. **Base de Datos Relacional y Almacenamiento (`Supabase Cloud v1.4.0`):** Instancia **PostgreSQL 15.8** (`evewseepikzqstsvrjai`) con 3 esquemas (`gestion`, `seguimiento`, `comunidad`), **34 tablas protegidas al 100 % con Row-Level Security (RLS)**, **8 vistas con `security_invoker = true`** y bucket `avatars`.

### 1.3 Diferencia entre calidad de producto y calidad de proceso

**Tabla 1. Dimensiones de calidad aplicadas en el ecosistema HabitApp**

| Dimensión | Pregunta que responde | Referente normativo | Evidencia verificable en el proyecto |
| :--- | :--- | :--- | :--- |
| **Calidad del producto** | ¿El software cumple características internas y externas medibles de calidad? | **ISO/IEC 25010:2023** (modelo) · **ISO/IEC 25023** (métricas) | Este documento (`MC-01`), [`plantilla_evaluacion_iso_25010_habitapp.md`](./plantilla_evaluacion_iso_25010_habitapp.md), [`MC-02`](./MC-02_Matriz_de_Verificacion_de_Calidad.md) e informes `PR-03` a `PR-09`. |
| **Calidad en uso** | ¿El usuario final logra sus objetivos con eficacia, eficiencia, ausencia de riesgo y satisfacción? | **ISO/IEC 25019:2023** | [`PR-08`](../Cap_III_Pruebas/PR-08%20Informe%20de%20Pruebas%20de%20Aceptaci%C3%B3n%20y%20Acta.md) (42/42 escenarios Gherkin UAT aprobados y puntaje **SUS = `87,5 / 100` Grado A**) y [`TR-04`](../Cap_V_Transicion/TR-04_Informe_de_Ejecucion_de_la_Capacitacion.md) (satisfacción Kirkpatrick `4,6 / 5,0`). |
| **Calidad del proceso** | ¿El ciclo de vida de ingeniería se ejecuta de forma controlada, trazable y repetible? | **ISO/IEC/IEEE 12207:2017** · Scrum Guide | [`GC-01`](../Cap_II_Control_de_Versiones/GC-01_Plan_de_Gestion_de_Configuracion_y_Control_de_Versiones.md), [`GC-02`](../Cap_II_Control_de_Versiones/GC-02_Informe_de_Evidencias_del_Repositorio.md) (`891` commits, `85` PRs bajo GitFlow) y pipelines CI/CD ([`DS-03`](../Cap_IV_Despliegue/DS-03_Especificacion_del_Pipeline_CICD.md)). |
| **Proceso de evaluación** | ¿Cómo se diseña, ejecuta y dictamina la evaluación de calidad de manera objetiva? | **ISO/IEC 25040:2024** | Secciones 5 y 6 de este documento y dictamen de liberación en [`PR-09`](../Cap_III_Pruebas/PR-09%20Informe%20de%20Cierre%20de%20Pruebas.md). |

### 1.4 Referencias normativas

**Tabla 2. Marco normativo y referentes técnicos adoptados**

| Referencia | Tipo | Aplicación concreta en HabitApp |
| :--- | :---: | :--- |
| **ISO/IEC 25010:2023** — *Systems and software Quality Requirements and Evaluation (SQuaRE)* | Norma Internacional | Modelo oficial de **9 características y 32 criterios** evaluados sobre `habitapp-api`, `habitapp-web`, `habitapp-mobile` y PostgreSQL 15.8. |
| **ISO/IEC 25023:2016** — *Measurement of system and software product quality* | Norma Internacional | Fórmulas matemáticas de cobertura funcional, comportamiento temporal (`p95`), densidad de defectos, cobertura de código y recuperabilidad. |
| **ISO/IEC 25040:2024** — *Quality evaluation framework* | Norma Internacional | Flujo de 5 etapas (establecer, especificar, diseñar, ejecutar y concluir la evaluación) y puntos de control `QG1` a `QG5`. |
| **ISO/IEC/IEEE 12207:2017** — *Software life cycle processes* | Norma Internacional | Procesos de gestión de configuración (`GC-01`), transición (`DS-02`), respaldo (`TR-01`) y migración (`TR-02`). |
| **ISO/IEC/IEEE 29119 (Partes 1 a 4)** — *Software Testing* | Norma Internacional | Planificación (`PR-01`), especificación y técnicas de diseño de pruebas (`PR-02`: Partición de Equivalencia, Valores Límite, 9 Tablas de Decisión, Transición de Estados, Cobertura de Ramas y BDD Gherkin). |
| **Glosario ISTQB (CTFL v4.0)** | Referente Industrial | Terminología estandarizada de niveles, tipos de prueba, severidad y gestión de defectos (`PR-07`). |
| **OWASP Top 10:2021 / OWASP ASVS v4.0** | Referente de Seguridad | Verificación de seguridad dinámica con **OWASP ZAP** (`CP-NF-006`), autenticación JWT `HS256`, `bcrypt`, `Helmet` y RLS en 34 tablas. |
| **W3C WCAG 2.2 Nivel AA** | Estándar Web | Evaluación de accesibilidad en `habitapp-web` con Google Lighthouse (`93–98 / 100`, contraste $\ge 4.5:1$ y atributos ARIA). |

---

## 2. Contexto del sistema

| Campo | Detalle real del proyecto HabitApp |
| :--- | :--- |
| **Nombre del sistema** | **HabitApp** — Plataforma Integral Multiplataforma de Seguimiento de Hábitos, Gamificación y Bienestar Comunitario |
| **Objetivo de negocio** | Facilitar la construcción y adherencia a hábitos saludables mediante seguimiento diario idempotente, cálculo de rachas en huso horario local (`UTC-5`), gamificación por logros y puntos, retos comunitarios y acompañamiento por entrenadores certificados. |
| **Alcance funcional** | **42 Historias de Usuario (`US001` a `US042`)** y **132 criterios de aceptación** distribuidos en 7 módulos: Autenticación y Perfil, Hábitos, Registro y Rachas, Gamificación, Comunidad y Retos, Panel de Entrenador y Panel de Administración. |
| **Usuarios y roles (`gestion.roles`)** | 1. **Usuario:** Gestiona sus hábitos diarios, recordatorios, perfil de salud, retos y foros.<br>2. **Entrenador (Coach / Especialista):** Supervisa el progreso de sus pupilos en solo lectura, diseña rutinas y emite seguimientos.<br>3. **Administrador:** Gestiona estados de cuentas (`Activo`/`Suspendido`), asigna roles, modera foros/comentarios y administra catálogos. |
| **Arquitectura y stack tecnológico** | • **Backend:** NestJS 11 (Node.js 22 LTS), TypeScript, Nodemailer + Gmail SMTP, Swagger OpenAPI 3.0, desplegado en Azure App Service (`habitapp-rg`).<br>• **Frontend Web:** Next.js 16 (App Router + Turbopack), React 19, TailwindCSS, Zod, 4 capas limpias, desplegado en Vercel.<br>• **Frontend Móvil:** Flutter 3.47.0 (Dart 3.x), Riverpod, `DioClient`, `FlutterSecureStorage`, `local_auth`, `geolocator`, `flutter_local_notifications`, `fl_chart` y `pdf`.<br>• **Base de Datos:** PostgreSQL 15.8 en Supabase Cloud (`evewseepikzqstsvrjai`, 34 tablas con RLS activo, 8 vistas `security_invoker`, 6 migraciones SQL consolidadas). |
| **Criticidad del sistema** | **Media-Alta.** Gestiona credenciales de autenticación (`password_hash`), datos antropométricos de salud (`seguimiento.perfil_salud`) y ubicación física en el dispositivo móvil, exigiendo cumplimiento estricto de la **Ley 1581 de 2012 (Habeas Data en Colombia)** y protección de seguridad operacional (*Safety*). |
| **Restricciones del proyecto** | Equipo de 4 aprendices ADSO (Ficha 3278641), infraestructura en planes gratuitos y créditos académicos (*Azure for Students*, Supabase Free Tier, Vercel Hobby, SonarQube Cloud) con costo operativo de **\$0 USD/mes**. |

---

## 3. Modelo de calidad adoptado: ISO/IEC 25010:2023

La norma **ISO/IEC 25010:2023** estructura la calidad del producto de software en **nueve (9) características fundamentales**, descompuestas en subcaracterísticas medibles. Respecto a la edición anterior (2011), la revisión 2023 incorpora la novena característica **Seguridad Operacional / Protección (*Safety*)** y actualiza el enfoque de **Capacidad de Interacción (*Interaction Capability / Usability*)** y **Flexibilidad (*Flexibility / Portability*)**.

![Figura 1. Modelo de calidad del producto ISO/IEC 25010:2023](./imagenes/MC-01_figura1_modelo_iso_25010_2023.png)

*Figura 1. Modelo de calidad del producto ISO/IEC 25010:2023 (9 características) — Fuente: Adaptado de ISO/IEC 25010:2023*

### 3.1 Priorización de las 9 características

En coherencia con la matriz de evaluación detallada en el **Anexo 1 ([`plantilla_evaluacion_iso_25010_habitapp.md`](./plantilla_evaluacion_iso_25010_habitapp.md))**, cada subcaracterística evaluada recibe un **Peso de importancia de `5` (Alta criticidad)** y se califica en escala de `0` a `5`, donde el puntaje máximo de cada característica es $\sum (\text{Peso}_i \times 5)$.

**Tabla 3. Priorización y ponderación de las 9 características de calidad en HabitApp**

| # | Característica ISO/IEC 25010:2023 | N.º Subcaracterísticas Evaluadas | Peso por Criterio | Puntaje Máximo Posible | Justificación técnica en el ecosistema HabitApp | Prioridad |
| :---: | :--- | :---: | :---: | :---: | :--- | :---: |
| **1** | **Adecuación Funcional** (*Functional Suitability*) | 3 (Completitud, Corrección, Pertinencia) | 5 | **75** | Garantizar el cumplimiento del 100 % de las 42 Historias de Usuario (`US001` a `US042`), el cálculo exacto de rachas consecutivas en `UTC-5` y la segregación estricta de vistas por rol (`Usuario`, `Entrenador`, `Administrador`). | **Alta** |
| **2** | **Eficiencia de Desempeño** (*Performance Efficiency*) | 3 (Comportamiento temporal, Utilización de recursos, Capacidad) | 5 | **75** | Asegurar tiempos de respuesta fluidos (`p95 < 800 ms`) en el check-in diario, dashboard y mapa de calor de 90 días bajo carga concurrente de 100 usuarios virtuales (VUs) sin agotar la instancia B1 en Azure. | **Alta** |
| **3** | **Compatibilidad** (*Compatibility*) | 2 (Coexistencia, Interoperabilidad) | 5 | **50** | Coexistencia armónica de la app móvil en Android 10–14 (alarmas en segundo plano, GPS y biometría) e interoperabilidad simultánea de la API REST (`/api/v1` OpenAPI 3.0) con Next.js, Flutter, Supabase y Gmail SMTP. | **Alta** |
| **4** | **Capacidad de Interacción / Usabilidad** (*Interaction Capability*) | 6 (Reconocimiento, Aprendizaje, Operabilidad, Protección contra errores, Estética, Accesibilidad) | 5 | **150** | Al ser una app de uso cotidiano, requiere curva de aprendizaje menor a 2 minutos, actualización optimista en 1 clic, atajos de teclado (`Ctrl+K`), modo claro/oscuro y cumplimiento de accesibilidad WCAG 2.2 AA. | **Alta** |
| **5** | **Fiabilidad** (*Reliability*) | 4 (Madurez, Disponibilidad, Tolerancia a fallos, Capacidad de recuperación) | 5 | **100** | Cero bugs en producción (`Rating A` en SonarQube Cloud), renovación silenciosa de JWT (`/auth/refresh`), tolerancia a fallos de red/SMTP y restauración verificada de base de datos y Storage en menos de 1 minuto (`TR-01`). | **Alta** |
| **6** | **Seguridad** (*Security*) | 5 (Confidencialidad, Integridad, No repudio, Responsabilidad, Autenticidad) | 5 | **125** | Protección de credenciales con `bcrypt (salt=10)`, JWT `HS256`, cookies `HttpOnly`, Android Keystore, `ValidationPipe` contra SQLi/XSS, **34/34 tablas con RLS activo** y **8/8 vistas con `security_invoker = true`**. | **Crítica** |
| **7** | **Mantenibilidad** (*Maintainability*) | 5 (Modularidad, Reusabilidad, Analizabilidad, Modificabilidad, Capacidad de prueba) | 5 | **125** | Arquitectura Limpia desacoplada en los 3 repositorios, **`0` issues en SonarQube Cloud**, duplicación `< 0,5 %`, complejidad cognitiva $\le 15$ y **398 pruebas automatizadas** con cobertura unitaria del `86,42 %`. | **Crítica** |
| **8** | **Flexibilidad / Portabilidad** (*Flexibility*) | 3 (Adaptabilidad, Facilidad de instalación, Facilidad de sustitución) | 5 | **75** | Diseño responsivo sin overflow (`360 px` a `1920 px`), compatibilidad Android API 29–34, instalación reproducible con 6 migraciones SQL (`.env.example` documentados) y portabilidad completa de Supabase a PostgreSQL puro (`TR-02`). | **Alta** |
| **9** | **Seguridad Operacional / Protección** (*Safety* — ISO 25010:2023) | 5 (Restricción operativa, Identificación de riesgos, Protección ante fallos, Advertencia de riesgos, Integración segura) | 5 | **125** | Prevención de metas fisiológicas dañinas (`CHECK` y Zod), **procesamiento de GPS 100 % *on-device* sin transmitir coordenadas al servidor** (evitando rastreo físico), *fail-safe* biométrico y moderación en cascada de contenido peligroso. | **Alta** |
| **TOTAL** | **9 Características ISO/IEC 25010:2023** | **36 Subcaracterísticas / Criterios** | **5** | **900 pts** *(775 pts en versión 8 características)* | **Cobertura integral del estándar ISO/IEC 25010:2023** | — |

---

## 4. Especificación de métricas, fórmulas y umbrales (ISO/IEC 25023)

Para cada característica y subcaracterística se define la métrica cuantitativa basada en **ISO/IEC 25023**, su fórmula matemática, el umbral obligatorio de aceptación, el instrumento de medición y el **valor real obtenido en HabitApp**:

**Tabla 4. Catálogo de métricas ISO/IEC 25023, umbrales y resultados reales medidos**

| Característica / Subcaracterística | Métrica (ISO/IEC 25023) | Fórmula de medición | Umbral exigido | Instrumento / Informe | Resultado real en HabitApp |
| :--- | :--- | :--- | :---: | :--- | :---: |
| **Adecuación Funcional / Completitud** | Cobertura de implementación funcional | $\frac{\text{HU implementadas y aceptadas}}{\text{HU comprometidas en el alcance}} \times 100$ | $\ge 95,0\ \%$ | Backlog + `PR-02` + `PR-08` | **`100,0 %`** (`42 / 42` HU y `132 / 132` CA) |
| **Adecuación Funcional / Corrección** | Tasa global de casos de prueba aprobados | $\frac{\text{Casos de prueba aprobados}}{\text{Casos de prueba ejecutados}} \times 100$ | $\ge 95,0\ \%$ | `PR-04`, `PR-05`, `PR-06`, `PR-08` | **`99,75 %`** (`397 / 398` casos aprobados) |
| **Eficiencia / Comportamiento temporal** | Tiempo de respuesta en percentil 95 (`p95`) | $P_{95}(\text{latencia de endpoints críticos bajo carga})$ | $\le 800\text{ ms}$ | Grafana k6 (`PR-06 §4`) | **`386 ms`** (promedio: **`179 ms`**) |
| **Eficiencia / Utilización de recursos** | Consumo máximo de CPU y RAM bajo carga | $\max(\text{CPU \%}) \land \max(\text{RAM MB})$ con 100 VUs | $\le 75\ \%\text{ CPU}$<br>$\le 512\text{ MB}$ | Monitor Node.js + k6 (`CP-NF-003`) | **`54,2 %` CPU** y **`310 MB` RAM** |
| **Eficiencia / Capacidad** | Concurrencia sostenida sin errores de servidor | Usuarios virtuales (VUs) simultáneos con tasa `HTTP 5xx < 1 %` | $\ge 50\text{ VUs}$ | Grafana k6 (`48.600` req en `PR-06`) | **`100 VUs`** (`64,8 req/s`, **`0,00 %` HTTP 5xx**) |
| **Compatibilidad / Interoperabilidad** | Conformidad de contratos OpenAPI 3.0 | $\frac{\text{Endpoints conformes a esquema JSON}}{\text{Total endpoints `/api/v1/*`}} \times 100$ | `100,0 %` | Supertest + Swagger (`PR-05`, 82 casos) | **`100,0 %`** (integración API $\leftrightarrow$ Web/Móvil) |
| **Capacidad de Interacción / Reconocimiento** | Puntaje en escala de usabilidad SUS | $\text{Puntaje SUS promedio en sesiones UAT}$ | $\ge 80,0 / 100$ | Encuesta SUS (`PR-08 §4`) | **`87,5 / 100`** (**Grado A — Excelente**) |
| **Capacidad de Interacción / Aprendizaje** | Tiempo de aprendizaje en primera tarea | Tiempo medio para registrarse y crear el primer hábito sin manual | $\le 2,00\text{ min}$ | Sesiones UAT (`PR-08 Tabla 3`) | **`1,12 min`** (`92,3 %` éxito en `TR-04`) |
| **Capacidad de Interacción / Accesibilidad** | Índice de accesibilidad web WCAG 2.2 AA | Puntaje de auditoría Google Lighthouse Accessibility | $\ge 90 / 100$ | Google Lighthouse (`CP-NF-005`) | **`93 a 98 / 100`** (contraste `5.4:1`) |
| **Fiabilidad / Madurez** | Calificación de fiabilidad y bugs estáticos | Issues de tipo *Bug / Reliability* abiertos en SonarQube Cloud | `0` (`Rating A`) | SonarQube Cloud (`PR-03`) | **`0` Bugs / `Rating A`** en los 3 repositorios |
| **Fiabilidad / Recuperabilidad** | Tiempo real de restauración de BD y Storage | $T_{\text{respaldo}} + T_{\text{descifrado}} + T_{\text{validación SHA-256}}$ | $\le \text{RTO } (4\text{ h})$ | Simulacro `scripts/respaldo_bd.sh` (`TR-01`) | **`42,35 segundos`** (`SHA-256` 100 % válido) |
| **Seguridad / Confidencialidad y RLS** | Vulnerabilidades altas/críticas y cobertura RLS | Vulnerabilidades altas abiertas en SAST/DAST + Tablas sin RLS | `0` vuln.<br>`100 %` RLS | SonarQube + OWASP ZAP (`PR-06`) + Supabase (`TR-02`) | **`0` vulnerabilidades** · **`34/34` tablas con RLS** y **`8/8` vistas `security_invoker`** |
| **Mantenibilidad / Analizabilidad** | Calificación SQALE de deuda técnica | Issues de mantenibilidad (*Code Smells*) abiertos en SonarQube | `0` (`Rating A`) | SonarQube Cloud (`PR-03`, Anexo 3) | **`0` Issues / `Rating A`** en los 3 repositorios |
| **Mantenibilidad / Reusabilidad** | Densidad de líneas duplicadas | $\frac{\text{Líneas duplicadas}}{\text{Líneas totales de código}} \times 100$ | $\le 3,0\ \%$ | SonarQube Cloud (`PR-03`) | **`< 0,5 %`** (`0,4 %` API · `0,1 %` Web · `0,0 %` Móvil) |
| **Mantenibilidad / Capacidad de prueba** | Cobertura de código en pruebas unitarias | $\frac{\text{Líneas ejecutadas por tests unitarios}}{\text{Total de líneas ejecutables}} \times 100$ | $\ge 80,0\ \%$ | Jest / `lcov` / `flutter test --coverage` (`PR-04`) | **`86,42 %` global** (`89,87 %` API · `95,65 %` Web · `80,76 %` Móvil) |
| **Flexibilidad / Instalabilidad y Portabilidad** | Éxito de instalación y migración a Postgres puro | Instalaciones y migraciones exitosas sin pérdida de filas | `100,0 %` | Manual `DS-04` y Plan de Migración `TR-02` | **`100,0 %`** (`2.513 / 2.513` filas migradas con `0` errores) |
| **Seguridad Operacional (*Safety*) / Privacidad física** | Fuga de coordenadas GPS por red | Peticiones HTTP que transmiten latitud/longitud del usuario al servidor | `0` envíos | `location_provider_test.dart` (`UT-206..210`, `CP-SIS-050`) | **`0` envíos por red** (cálculo Haversine **100 % *on-device***) |

---

## 5. Modelo de evaluación, agregación y resultados consolidados

El **Índice Global de Calidad (IGC)** se calcula agregando los puntajes obtenidos ($\text{Peso}_i \times \text{Calificación}_i$) sobre el puntaje máximo posible ($\text{Peso}_i \times 5$) de todas las subcaracterísticas evaluadas en la matriz oficial del **Anexo 1 ([`plantilla_evaluacion_iso_25010_habitapp.md`](./plantilla_evaluacion_iso_25010_habitapp.md))**:

$$\text{IGC} = \frac{\sum_{i=1}^{n} (\text{Peso}_i \times \text{Calificación}_i)}{\sum_{i=1}^{n} (\text{Peso}_i \times 5)} \times 100$$

* **Escala de decisión:**
  * $\text{IGC} \ge 90,0\ \% \rightarrow$ **Excelente (Calidad Superior — Liberación Aprobada)**
  * $80,0\ \% \le \text{IGC} < 90,0\ \% \rightarrow$ **Satisfactorio**
  * $70,0\ \% \le \text{IGC} < 80,0\ \% \rightarrow$ **Aceptable con plan de mejora**
  * $\text{IGC} < 70,0\ \% \rightarrow$ **Insatisfactorio (Rechazado)**

### Tabla 5. Resultado Consolidado de la Evaluación ISO/IEC 25010 en HabitApp (Sincronizado con el Anexo 1 — Excel/MD)

| Característica de Calidad (ISO/IEC 25010) | Puntaje Máximo Posible | Puntaje Obtenido | Proporción | Porcentaje de Calidad (%) | Nivel Alcanzado |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Adecuación Funcional** | 75 | 75 | 1,00 | **100,0 %** | Excelente |
| **2. Eficiencia de Desempeño (Rendimiento)** | 75 | 75 | 1,00 | **100,0 %** | Excelente |
| **3. Compatibilidad** | 50 | 50 | 1,00 | **100,0 %** | Excelente |
| **4. Capacidad de Interacción (Usabilidad)** | 150 | 145 | 0,97 | **96,7 %** | Excelente |
| **5. Fiabilidad** | 100 | 95 | 0,95 | **95,0 %** | Excelente |
| **6. Seguridad** | 125 | 120 | 0,96 | **96,0 %** | Excelente |
| **7. Mantenibilidad** | 125 | 125 | 1,00 | **100,0 %** | Excelente |
| **8. Flexibilidad (Portabilidad)** | 75 | 75 | 1,00 | **100,0 %** | Excelente |
| **SUBTOTAL (Versión 8 Características ISO/IEC 25010:2011)** | **775** | **760** | **0,9806** | **`98,06 %`** | **EXCELENTE** |
| **9. Seguridad Operacional (*Safety* — 9.ª Característica ISO/IEC 25010:2023)** | 125 | 125 | 1,00 | **100,0 %** | Excelente |
| **ÍNDICE GLOBAL DE CALIDAD (Versión 9 Características ISO/IEC 25010:2023)** | **900** | **885** | **0,9833** | **`98,33 %`** | **EXCELENTE ($\ge 90\ \%$)** |

---

## 6. Proceso de evaluación (ISO/IEC 25040) y puntos de control

**Tabla 6. Ejecución de las 5 etapas del marco de evaluación ISO/IEC 25040**

| Etapa ISO/IEC 25040 | Actividad ejecutada en el proyecto HabitApp | Artefacto / Entregable resultante |
| :--- | :--- | :--- |
| **1. Establecer los requisitos de evaluación** | Definición del propósito, alcance de los 4 componentes y priorización de las 9 características ISO/IEC 25010:2023. | Secciones 1 a 3 de este documento (`MC-01`). |
| **2. Especificar la evaluación** | Selección de las 17 métricas de ISO/IEC 25023, fórmulas matemáticas, instrumentos y umbrales de aceptación. | Sección 4 de este documento (`MC-01`) y matrices del Anexo 1. |
| **3. Diseñar la evaluación** | Mapeo de técnicas de verificación, herramientas, responsables (RACI) y diseño de los 398 casos de prueba. | [`MC-02`](./MC-02_Matriz_de_Verificacion_de_Calidad.md) (Anexo 2), [`PR-01`](../Cap_III_Pruebas/PR-01%20Plan%20Maestro%20de%20Pruebas%20de%20Software.md) y [`PR-02`](../Cap_III_Pruebas/PR-02%20Especificaci%C3%B3n%20de%20Casos%20de%20Prueba%20y%20Matriz%20de%20Trazabilidad.md). |
| **4. Ejecutar la evaluación** | Ejecución del análisis estático en SonarQube Cloud, las 398 pruebas dinámicas, las auditorías de carga/seguridad y el simulacro de respaldo/migración. | [`PR-03`](../Cap_III_Pruebas/PR-03%20Informe%20de%20An%C3%A1lisis%20Est%C3%A1tico%20de%20C%C3%B3digo.md) (Anexo 3), `PR-04` a `PR-08`, [`TR-01`](../Cap_V_Transicion/TR-01%20Plan%20de%20Respaldo%20y%20Recuperacion.md) y [`TR-02`](../Cap_V_Transicion/TR-02%20Plan%20de%20Migracion.md). |
| **5. Concluir la evaluación** | Cálculo del Índice Global de Calidad (`98,33 %`), verificación del 100 % de los criterios de salida y dictamen *GO* de liberación. | Sección 5 de `MC-01`, Anexo 1 y [`PR-09 Informe de Cierre de Pruebas`](../Cap_III_Pruebas/PR-09%20Informe%20de%20Cierre%20de%20Pruebas.md). |

![Figura 2. Puntos de control de calidad (quality gates) en el ciclo de vida](./imagenes/MC-01_figura2_quality_gates.png)

*Figura 2. Puntos de control de calidad (Quality Gates QG1 a QG5) en el ciclo de vida de HabitApp — Fuente: Elaboración propia con base en ISO/IEC/IEEE 12207*

**Tabla 7. Definición y estado de los Quality Gates del ciclo de vida**

| Quality Gate | Momento del ciclo | Criterio obligatorio para superarlo | Responsable | Estado |
| :---: | :--- | :--- | :--- | :---: |
| **QG1** | Cierre de Análisis | 42 Historias de Usuario (`US001` a `US042`) con 132 criterios de aceptación verificables bajo formato INVEST / Gherkin y matriz de riesgo asignada. | Carlos Mario Acosta Velásquez | **Superado** |
| **QG2** | Cierre de Diseño y BD | Arquitectura limpia de 4 capas validada, 6 migraciones SQL consolidadas sin duplicados y **34/34 tablas con políticas RLS** + **8/8 vistas con `security_invoker`**. | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | **Superado** |
| **QG3** | En cada Pull Request (`develop`) | Compilación limpia, linter sin errores, pruebas unitarias aprobadas y **`Quality Gate: Passed` (`0` issues) en SonarQube Cloud**. | Pipeline CI/CD (`.github/workflows/build.yml` y `ci.yml`) | **Superado** |
| **QG4** | Cierre de Pruebas (`PR-09`) | 100 % de los 398 casos ejecutados, aprobación $\ge 95\ \%$ (`99,75 %` real), cobertura unitaria $\ge 80\ \%$ (`86,42 %` real) y `0` defectos críticos o altos abiertos. | Carlos Mario Acosta Velásquez y Nicolás Estiben Crispoca Caicedo | **Superado** |
| **QG5** | Antes de Liberación a Producción | Simulacro de respaldo y restauración `TR-01` aprobado (`42,35 s`), migración `TR-02` validada, Acta UAT `PR-08` firmada y dictamen **GO** emitido. | Todo el equipo ADSO + Instructores SENA | **Superado** |

---

## 7. Roles y responsabilidades de calidad

| Rol en el Proyecto | Integrante(s) Responsable(s) | Responsabilidades dentro del Modelo de Calidad |
| :--- | :--- | :--- |
| **Tech Lead / Líder de Calidad y Pruebas** | Carlos Mario Acosta Velásquez | Define y mantiene el modelo `MC-01`, administra los Quality Gates en SonarQube Cloud, lidera la ejecución de las 398 pruebas (`PR-01` a `PR-09`) y consolida la evaluación ISO/IEC 25010. |
| **Responsable de Datos, Respaldos y Migración** | Breiner Rodríguez Causil | Garantiza la calidad de datos (DAMA-DMBOK), las políticas RLS en PostgreSQL 15.8 y la ejecución verificada de los planes `TR-01` y `TR-02`. |
| **Responsable de Calidad Móvil, Despliegue y Capacitación** | Nicolás Estiben Crispoca Caicedo | Verifica el análisis estático (`flutter analyze`), las pruebas en Android 10–14 (`DS-01` a `DS-04`) y lidera las sesiones de transferencia de conocimiento (`TR-03` y `TR-04`). |
| **Analista de Calidad y Verificación Documental** | Juan Esteban Díaz Galindo | Estructura las matrices `MC-01` y `MC-02`, ejecuta pruebas de humo y apoya la verificación de usabilidad y accesibilidad con Lighthouse. |
| **Instructores Evaluadores / Product Owner** | Víctor Cortés · Javier Yara · Zaida Ojeda | Validan los umbrales de calidad, auditan las evidencias empíricas y aprueban los entregables oficiales del Trimestre VI. |

---

## 8. Definición de Terminado (Definition of Done — DoD) alineada al modelo

Toda Historia de Usuario (`US001` a `US042`) y entregable del ecosistema HabitApp cumple la siguiente lista de verificación antes de darse por terminado:

- [x] El código fuente compila sin errores ni advertencias en los pipelines de CI (`npm run build`, `flutter analyze`).
- [x] Las pruebas unitarias y de integración están implementadas y aprobadas con una cobertura global superior al `80,0 %` (`86,42 %` alcanzado).
- [x] El **Quality Gate de SonarQube Cloud** se encuentra en estado **`Passed`** con **`0` issues de Seguridad, `0` de Fiabilidad y `0` de Mantenibilidad** en los 3 repositorios (`PR-03`).
- [x] Las 34 tablas de la base de datos cuentan con **Row-Level Security (RLS)** activo y las 8 vistas operan con `security_invoker = true`.
- [x] El Pull Request fue revisado y fusionado siguiendo las normas de **GitFlow y Conventional Commits 1.0.0** (`GC-01` y `GC-02`).
- [x] Los criterios de aceptación Gherkin fueron validados con puntaje SUS excelente (`87,5 / 100` en `PR-08`).

---

## 9. Control de cambios del modelo

Cualquier ajuste en los pesos de priorización, fórmulas de métricas o umbrales de aceptación debe registrarse en la tabla de control de versiones de este documento con su respectiva justificación técnica y contar con la aprobación del Tech Lead y del Instructor Evaluador antes de aplicarse a un nuevo ciclo de liberación.

---

## 10. Firmas

| Elaboró | Revisó y Consolidó | Aprobó (Instructor SENA) |
| :--- | :--- | :--- |
| *[Firma: Juan Díaz]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Juan Esteban Díaz Galindo | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Analista de Calidad | **Rol:** Tech Lead / Líder de QA | **Rol:** Instructor Evaluador |
| **Fecha:** 28/11/2026 | **Fecha:** 28/11/2026 | **Fecha:** 28/11/2026 |
