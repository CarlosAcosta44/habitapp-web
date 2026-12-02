![Logo SENA](./imagenes/logo_sena.png)

# CAPÍTULO I · MC-02 — Matriz de Verificación de Calidad

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Correspondencia entre las 9 características ISO/IEC 25010:2023, técnicas de verificación, responsables RACI y resultados finales*  
> **FASE: PLANEACIÓN Y VERIFICACIÓN DE CUMPLIMIENTO**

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
| **Fecha** | 29/11/2026 |
| **Ciudad** | Bogotá D.C. |

---

## Control del documento

### Historial de versiones

| Versión | Fecha | Autor(es) | Descripción del cambio |
| :--- | :--- | :--- | :--- |
| 0.1 | 28/10/2026 | Juan Esteban Díaz Galindo | Creación del documento a partir de la plantilla |
| 0.2 | 15/11/2026 | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil | Mapeo completo de las 9 características ISO/IEC 25010:2023 con las herramientas reales del proyecto y definición de la matriz RACI para todos los entregables |
| 1.0 | 29/11/2026 | Carlos Mario Acosta Velásquez, Juan Esteban Díaz Galindo, Breiner Rodríguez Causil y Nicolás Estiben Crispoca Caicedo | Diligenciamiento de la Tabla 3 (Estado de verificación por Sprint y valor final medido) con 100 % de cumplimiento de umbrales |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Juan Esteban Díaz Galindo y Carlos Mario Acosta Velásquez | *[Firma: Equipo HabitApp]* | 15/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | *[Firma: Carlos Acosta]* | 29/11/2026 |
| Aprobó (instructor / Product Owner) | Víctor Cortés / Javier Yara / Zaida Ojeda | | 29/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | [`MC-01_Modelo_de_Calidad_del_Producto.md`](./MC-01_Modelo_de_Calidad_del_Producto.md) |
| **Documento que lo sucede** | [`GC-01_Plan_de_Gestion_de_Configuracion_y_Control_de_Versiones.md`](../Cap_II_Control_de_Versiones/GC-01_Plan_de_Gestion_de_Configuracion_y_Control_de_Versiones.md) |
| **Norma / referente principal** | ISO/IEC 25010:2023 · ISO/IEC 25023:2016 · ISO/IEC 25040:2024 |

---

## Contenido

1. [Propósito](#1-propósito)
2. [Matriz característica → técnica → evidencia](#2-matriz-característica--técnica--evidencia)
3. [Matriz de cobertura de verificación (RACI)](#3-matriz-de-cobertura-de-verificación-raci)
4. [Estado consolidado de verificación por Sprint y cierre final](#4-estado-consolidado-de-verificación-por-sprint-y-cierre-final)
5. [Firmas](#5-firmas)

---

## 1. Propósito

Esta matriz traduce el Modelo de Calidad del Producto ([`MC-01`](./MC-01_Modelo_de_Calidad_del_Producto.md)) en un plan de verificación trazable y auditable: para cada una de las **9 características de ISO/IEC 25010:2023** establece con qué técnica de ingeniería se verifica, qué herramienta automatizada o manual la mide, en qué momento del ciclo de vida se ejecuta, quién es el responsable y en qué documento oficial del repositorio reposa la evidencia objetiva.

---

## 2. Matriz característica → técnica → evidencia

**Tabla 1. Matriz de trazabilidad entre características ISO/IEC 25010:2023 y evidencias del proyecto**

| # | Característica ISO/IEC 25010:2023 | Técnicas de verificación aplicadas (ISO/IEC/IEEE 29119-4) | Herramientas utilizadas | Momento de ejecución | Documento(s) de evidencia en el repositorio | Responsable principal |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Adecuación Funcional** | Partición de Equivalencia (PE), Análisis de Valores Límite (AVL), 9 Tablas de Decisión (`TD1` a `TD9`), Pruebas E2E y Escenarios BDD Gherkin sobre las 42 HU | Jest · React Testing Library · `flutter_test` · Playwright · Gherkin | En cada Sprint / Cierre UAT | [`PR-02`](../Cap_III_Pruebas/PR-02%20Especificaci%C3%B3n%20de%20Casos%20de%20Prueba%20y%20Matriz%20de%20Trazabilidad.md), [`PR-04`](../Cap_III_Pruebas/PR-04%20Informe%20de%20Pruebas%20Unitarias%20y%20An%C3%A1lisis%20de%20Cobertura.md), [`PR-06`](../Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md), [`PR-08`](../Cap_III_Pruebas/PR-08%20Informe%20de%20Pruebas%20de%20Aceptaci%C3%B3n%20y%20Acta.md) y [`Plantilla ISO 25010 §2.1`](./plantilla_evaluacion_iso_25010_habitapp.md) | Carlos Mario Acosta Velásquez y Nicolás Estiben Crispoca Caicedo |
| **2** | **Eficiencia de Desempeño** | Pruebas de carga concurrente (100 VUs), estrés sostenido (10 min / 48.600 peticiones) y perfilado de CPU/RAM | **Grafana k6** (`load-test-pr06.k6.js`) · Monitor de procesos Node.js | Pre-Release / Cierre de Sistema | [`PR-06 §4 (Pruebas de Rendimiento)`](../Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md) y [`Plantilla ISO 25010 §2.2`](./plantilla_evaluacion_iso_25010_habitapp.md) | Carlos Mario Acosta Velásquez |
| **3** | **Compatibilidad** | Pruebas de contrato API REST (OpenAPI 3.0) y pruebas de coexistencia multi-dispositivo en Android 10, 12, 13 y 14 | **Supertest** (`82` casos `CP-INT-001..082`) · Swagger · Emuladores Android AVD API 29–34 | Integración de Sprint / Release | [`PR-05 (Pruebas de Integración)`](../Cap_III_Pruebas/PR-05%20Informe%20de%20Pruebas%20de%20Integraci%C3%B3n.md), [`PR-06 §7`](../Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md) y [`Plantilla ISO 25010 §2.3`](./plantilla_evaluacion_iso_25010_habitapp.md) | Carlos Mario Acosta Velásquez y Nicolás Estiben Crispoca Caicedo |
| **4** | **Capacidad de Interacción (Usabilidad)** | Evaluación con usuarios reales bajo escala **SUS**, cronometraje de tareas de aprendizaje, auditoría WCAG 2.2 AA y pruebas de protección contra error | **Google Lighthouse** · Encuesta SUS · modelo Kirkpatrick Nivel 1 y 2 | UAT / Sesiones de Capacitación | [`PR-06 §6`](../Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md), [`PR-08 §4`](../Cap_III_Pruebas/PR-08%20Informe%20de%20Pruebas%20de%20Aceptaci%C3%B3n%20y%20Acta.md), [`TR-04`](../Cap_V_Transicion/TR-04_Informe_de_Ejecucion_de_la_Capacitacion.md) y [`Plantilla ISO 25010 §2.4`](./plantilla_evaluacion_iso_25010_habitapp.md) | Juan Esteban Díaz Galindo y Nicolás Estiben Crispoca Caicedo |
| **5** | **Fiabilidad** | Análisis estático de bugs, pruebas de tolerancia a fallos (red/SMTP), renovación silenciosa de JWT y simulacro real de respaldo/restauración cifrada | **SonarQube Cloud** · Jest · `scripts/respaldo_bd.sh` (`pg_dump` + `openssl AES-256` + `sha256sum`) | Cada PR / Simulacro Pre-Producción | [`PR-03`](../Cap_III_Pruebas/PR-03%20Informe%20de%20An%C3%A1lisis%20Est%C3%A1tico%20de%20C%C3%B3digo.md), [`PR-06`](../Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md), [`TR-01 §7`](../Cap_V_Transicion/TR-01%20Plan%20de%20Respaldo%20y%20Recuperacion.md) y [`Plantilla ISO 25010 §2.5`](./plantilla_evaluacion_iso_25010_habitapp.md) | Breiner Rodríguez Causil y Carlos Mario Acosta Velásquez |
| **6** | **Seguridad** | Análisis SAST, escaneo DAST (OWASP Top 10), pruebas de autorización por rol (`TD6`/`TD7`) y sonda automatizada de políticas RLS en las 34 tablas | **SonarQube Cloud** · **OWASP ZAP** · `security-system.e2e-spec.ts` · Sonda RLS PostgreSQL 15.8 | Cada PR / Auditoría de Seguridad | [`PR-03`](../Cap_III_Pruebas/PR-03%20Informe%20de%20An%C3%A1lisis%20Est%C3%A1tico%20de%20C%C3%B3digo.md), [`PR-05`](../Cap_III_Pruebas/PR-05%20Informe%20de%20Pruebas%20de%20Integraci%C3%B3n.md), [`PR-06 §5`](../Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md), [`TR-02 §6`](../Cap_V_Transicion/TR-02%20Plan%20de%20Migracion.md) y [`Plantilla ISO 25010 §2.6`](./plantilla_evaluacion_iso_25010_habitapp.md) | Carlos Mario Acosta Velásquez y Breiner Rodríguez Causil |
| **7** | **Mantenibilidad** | Análisis estático de deuda técnica (SQALE), complejidad cognitiva ($\le 15$), duplicación de código y medición de cobertura unitaria de líneas y ramas | **SonarQube Cloud** · ESLint · `flutter analyze` · Jest `--coverage` · `lcov` | En cada Pull Request (`build.yml` y `ci.yml`) | [`PR-03 (Análisis Estático)`](../Cap_III_Pruebas/PR-03%20Informe%20de%20An%C3%A1lisis%20Est%C3%A1tico%20de%20C%C3%B3digo.md), [`PR-04 (Cobertura Unitaria)`](../Cap_III_Pruebas/PR-04%20Informe%20de%20Pruebas%20Unitarias%20y%20An%C3%A1lisis%20de%20Cobertura.md) y [`Plantilla ISO 25010 §2.7`](./plantilla_evaluacion_iso_25010_habitapp.md) | Carlos Mario Acosta Velásquez |
| **8** | **Flexibilidad (Portabilidad)** | Pruebas de diseño responsivo multi-resolución, instalación limpia siguiendo manual y exportación/migración de Supabase a PostgreSQL 15+ puro | **Playwright** (`CP-NF-001`) · `respaldo_datos_api.mjs` · `psql` · `.env.example` | Release / Transición | [`PR-06 §6`](../Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md), [`DS-04`](../Cap_IV_Despliegue/DS-04_Manual_de_Instalacion.md), [`TR-02 §7`](../Cap_V_Transicion/TR-02%20Plan%20de%20Migracion.md) y [`Plantilla ISO 25010 §2.8`](./plantilla_evaluacion_iso_25010_habitapp.md) | Breiner Rodríguez Causil y Nicolás Estiben Crispoca Caicedo |
| **9** | **Seguridad Operacional (*Safety*)** | Validación de límites fisiológicos seguros, verificación de aislamiento de GPS *on-device* (`0` envíos por red), *fail-safe* biométrico (`TD9`) y moderación en cascada | `location_provider_test.dart` · `biometric_provider_test.dart` · Zod / `class-validator` / PostgreSQL `CHECK` | Pruebas Unitarias, Sistema y Moderación | [`PR-04`](../Cap_III_Pruebas/PR-04%20Informe%20de%20Pruebas%20Unitarias%20y%20An%C3%A1lisis%20de%20Cobertura.md), [`PR-05`](../Cap_III_Pruebas/PR-05%20Informe%20de%20Pruebas%20de%20Integraci%C3%B3n.md), [`PR-06`](../Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md) y [`Plantilla ISO 25010 §2.9`](./plantilla_evaluacion_iso_25010_habitapp.md) | Carlos Mario Acosta Velásquez |

---

## 3. Matriz de cobertura de verificación (RACI)

> **Convención RACI:** **R** = Responsable de elaborar/ejecutar · **A** = Aprueba (*Accountable*) · **C** = Consultado · **I** = Informado.

**Tabla 2. Matriz RACI del paquete documental del Trimestre VI**

| Capítulo / Documento Entregable | Tech Lead / Líder QA (Carlos Acosta) | Resp. BD y Transición (Breiner Rodríguez) | Resp. Mobile y Despliegue (Nicolás Crispoca) | Analista QA y Docs (Juan Díaz) | Instructores SENA / Product Owner |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`MC-01` Modelo de calidad + Anexo Plantilla ISO 25010** | **R / A** | **C** | **C** | **R** | **A** |
| **`MC-02` Matriz de verificación de calidad** | **R / A** | **C** | **C** | **R** | **A** |
| **`GC-01` y `GC-02` Control de versiones y evidencias Git** | **R / A** | **C** | **C** | **I** | **A** |
| **`PR-01` y `PR-02` Plan maestro y 398 casos de prueba** | **R / A** | **C** | **C** | **C** | **A** |
| **`PR-03` Informe de análisis estático (SonarQube Cloud)** | **R / A** | **R** | **R** | **C** | **A** |
| **`PR-04`, `PR-05`, `PR-06` y `PR-07` Ejecución y defectos** | **R / A** | **R** | **R** | **R** | **I** |
| **`PR-08` y `PR-09` Aceptación UAT e informe de cierre** | **R / A** | **C** | **C** | **C** | **A** |
| **`DS-01` a `DS-04` Arquitectura, instalación y CI/CD** | **R / A** | **C** | **R** | **C** | **A** |
| **`TR-01` y `TR-02` Planes de respaldo y migración** | **R / A** | **R** | **I** | **C** | **A** |
| **`TR-03` y `TR-04` Plan e informe de capacitación** | **A** | **C** | **R** | **R** | **A** |

---

## 4. Estado consolidado de verificación por Sprint y cierre final

La siguiente tabla registra la evolución de las métricas de calidad desde el Sprint 3 hasta el cierre definitivo del Trimestre VI (**Sprint 4 / Release Producción**), demostrando el cumplimiento del **100 % de los umbrales exigidos en `MC-01`**:

**Tabla 3. Evolución y estado final de verificación de las métricas de calidad**

| Característica ISO/IEC 25010:2023 | Métrica verificada | Umbral (`MC-01`) | Valor Sprint 3 (Antes de remediación) | Valor Final (Sprint 4 / Release) | Estado Final |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **1. Adecuación Funcional** | Cobertura de Historias de Usuario (`US001`–`US042`) | $\ge 95,0\ \%$ | `90,5 %` (`38/42` HU) | **`100,0 %` (`42/42` HU)** | **CUMPLE** |
| **1. Adecuación Funcional** | Tasa de aprobación de casos de prueba (`398` casos) | $\ge 95,0\ \%$ | `94,2 %` (`9` defectos abiertos) | **`99,75 %` (`397/398` aprobados)** | **CUMPLE** |
| **2. Eficiencia de Desempeño** | Tiempo de respuesta API en percentil 95 (`p95`) | $\le 800\text{ ms}$ | `510 ms` | **`386 ms` (promedio `179 ms`)** | **CUMPLE** |
| **2. Eficiencia de Desempeño** | Concurrencia sostenida sin errores `HTTP 5xx` | $\ge 50\text{ VUs}$ | `50 VUs` | **`100 VUs` (`0,00 %` error en `48.600` req)** | **CUMPLE** |
| **3. Compatibilidad** | Conformidad de contratos de integración API REST | `100,0 %` | `96,3 %` | **`100,0 %` (`82` pruebas de integración)** | **CUMPLE** |
| **4. Capacidad de Interacción** | Puntaje de usabilidad SUS en pruebas UAT (`PR-08`) | $\ge 80,0 / 100$ | `82,0 / 100` | **`87,5 / 100` (Grado A — Excelente)** | **CUMPLE** |
| **4. Capacidad de Interacción** | Puntaje Google Lighthouse Accessibility (WCAG 2.2 AA) | $\ge 90 / 100$ | `86 / 100` (`DEF-009` abierto) | **`93 a 98 / 100` (`DEF-009` corregido)** | **CUMPLE** |
| **5. Fiabilidad** | Calificación de fiabilidad y Bugs en SonarQube Cloud | `Rating A` (`0` Bugs) | `Rating B` (`2` issues en API) | **`Rating A` (`0` Bugs en los 3 repos)** | **CUMPLE** |
| **5. Fiabilidad** | Tiempo de restauración en simulacro de respaldo (`TR-01`) | $\le 4\text{ horas}$ | Pendiente de simulacro | **`42,35 segundos` (`SHA-256` verificado)** | **CUMPLE** |
| **6. Seguridad** | Vulnerabilidades críticas/altas en SonarQube y OWASP ZAP | `0` | `1` alta (`DEF-005` / `DEF-006`) | **`0` vulnerabilidades (`100 %` Hotspots revisados)** | **CUMPLE** |
| **6. Seguridad** | Tablas con RLS activo y vistas con `security_invoker` | `34/34` tablas<br>`8/8` vistas | `19/34` tablas con RLS | **`34/34` tablas con RLS (`100 %`) y `8/8` vistas** | **CUMPLE** |
| **7. Mantenibilidad** | Calificación SQALE y Code Smells en SonarQube Cloud | `Rating A` (`0` Issues) | `42` Code Smells acumulados | **`Rating A` (`0` Issues en los 3 repos)** | **CUMPLE** |
| **7. Mantenibilidad** | Porcentaje de duplicación de código en los 3 repositorios | $\le 3,0\ \%$ | `1,7 %` | **`< 0,5 %` (`0,4 %` API · `0,1 %` Web · `0,0 %` Móvil)** | **CUMPLE** |
| **7. Mantenibilidad** | Cobertura global de pruebas unitarias (`210` tests) | $\ge 80,0\ \%$ | `74,8 %` | **`86,42 %` (`89,87 %` API · `95,65 %` Web · `80,76 %` Móvil)** | **CUMPLE** |
| **8. Flexibilidad** | Éxito de instalación (`DS-04`) y migración de datos (`TR-02`) | `100,0 %` | `4` registros con puntos en `0` | **`100,0 %` (`2.513/2.513` filas · `0` inconsistencias)** | **CUMPLE** |
| **9. Seguridad Operacional (*Safety*)** | Procesamiento GPS *on-device* y *fail-safe* biométrico | `0` fugas GPS<br>`100 %` fallback | `100 %` | **`0` envíos GPS por red · `100 %` tests `TD8`/`TD9`** | **CUMPLE** |
| **ÍNDICE GLOBAL DE CALIDAD (IGC)** | **Promedio ponderado ISO/IEC 25010:2023 (`885 / 900` pts)** | **$\ge 90,0\ \%$** | **`88,40 %`** | **`98,33 %` (EXCELENTE)** | **APROBADO** |

---

## 5. Firmas

| Elaboró | Revisó y Consolidó | Aprobó (Instructor SENA) |
| :--- | :--- | :--- |
| *[Firma: Juan Díaz]* | *[Firma: Carlos Acosta]* | |
| **Nombre:** Juan Esteban Díaz Galindo | **Nombre:** Carlos Mario Acosta Velásquez | **Nombre:** Víctor Cortés / Javier Yara |
| **Rol:** Analista de Calidad | **Rol:** Tech Lead / Líder de QA | **Rol:** Instructor Evaluador |
| **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 | **Fecha:** 29/11/2026 |
