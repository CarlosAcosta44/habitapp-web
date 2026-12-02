# Guion de Presentación — Entregable 1: Pruebas de Software (HabitApp)

> **Estructura del Entregable 1 (Uno - Pruebas):**
> 1. `PR-01` Plan Maestro de Pruebas
> 2. `PR-02` Especificación de Casos de Prueba y Matriz de Trazabilidad
> 3. `PR-07` Registro y Gestión de Defectos
> 4. `PR-09` Informe de Cierre de Pruebas *(resumen consolidado)*
> 5. **Demostración en vivo** de los **12 tipos de prueba / actividad** exigidos por la instructora.

---

## Parte 1: Guion para Presentar los 4 Documentos (1–2 párrafos por documento)

### 1. `PR-01` — Plan Maestro de Pruebas
> **Ubicación:** `.docs/7-entregables-trimestre-vi/Cap_III_Pruebas/PR-01 Plan Maestro de Pruebas de Software.md`

**Qué decir (memorizable):**
> «Iniciamos con el **PR-01, Plan Maestro de Pruebas**, donde definimos la estrategia integral de aseguramiento de calidad para el ecosistema HabitApp: API en NestJS, aplicación web en Next.js y aplicación móvil en Flutter. En este documento establecimos el alcance funcional y no funcional, los niveles de prueba —unitarias, integración, seguridad, API, sistema E2E, carga, estrés y regresión—, los roles responsables y los criterios de entrada y salida.
>
> Todo el plan está alineado con el estándar **ISO/IEC 25010** y exige como criterio de liberación cero defectos críticos o bloqueantes, cobertura automatizada verificable y aprobación del Quality Gate antes de cualquier despliegue.»

### 2. `PR-02` — Especificación de Casos de Prueba y Matriz de Trazabilidad
> **Ubicación:** `.docs/7-entregables-trimestre-vi/Cap_III_Pruebas/PR-02 Especificación de Casos de Prueba y Matriz de Trazabilidad.md`

**Qué decir (memorizable):**
> «Continuamos con el **PR-02, Especificación de Casos de Prueba y Matriz de Trazabilidad**. Aquí diseñamos cada caso de prueba aplicando técnicas de caja negra y caja blanca —partición de equivalencia, valores límite y tablas de decisión— detallando precondiciones, entradas, pasos y resultados esperados.
>
> Cada caso cuenta con un identificador único trazado directamente contra las Historias de Usuario y requisitos del sistema, asegurando cobertura verificable en autenticación, hábitos, rachas, comunidad, entrenador y administración.»

### 3. `PR-07` — Registro y Gestión de Defectos
> **Ubicación:** `.docs/7-entregables-trimestre-vi/Cap_III_Pruebas/PR-07 Registro y Gestión de Defectos.md`

**Qué decir (memorizable):**
> «En el **PR-07, Registro y Gestión de Defectos**, documentamos el ciclo de vida de cada hallazgo encontrado durante las pruebas: severidad, evidencia, causa raíz técnica y validación de cierre.
>
> Entre las correcciones más críticas cerradas destacan la habilitación de Row Level Security (RLS) en las 34 tablas de Supabase, la corrección del cálculo de rachas activas para validar continuidad real de fechas, la sanitización de tipos nulos en reportes móviles y la limpieza del estado de perfil al cambiar de cuenta.»

### 4. `PR-09` — Informe de Cierre de Pruebas
> **Ubicación:** `.docs/7-entregables-trimestre-vi/Cap_III_Pruebas/PR-09 Informe de Cierre de Pruebas.md`

**Qué decir (memorizable):**
> «Por último, el **PR-09, Informe de Cierre de Pruebas**, consolida las métricas finales del ciclo QA: el 100 % de las pruebas automatizadas planificadas aprobaron sin fallos, el análisis estático reporta cero errores bloqueantes y la tasa de resolución de defectos críticos es del 100 %. Con esto damos paso a la demostración en vivo.»

---

## Parte 2: Guion de Demostración en Vivo (Los 12 Tipos de la Tabla)

| # | Tipo de prueba / actividad | Herramienta en HabitApp | Estado |
| :-: | :--- | :--- | :---: |
| 1 | **Pruebas unitarias** | Jest (API + Web) y Flutter Test (Móvil) | ✅ Listo (210 tests) |
| 2 | **Pruebas de integración** | Jest + Supertest (API) y Jest Integration (Web↔API) | ✅ Listo (4 suites) |
| 3 | **Pruebas de seguridad** | Jest/Supertest (JWT + RBAC) + RLS Supabase (`curl`) | ✅ Listo |
| 4 | **Verificación de disponibilidad** | Swagger UI (`/api/docs`) + `/api/v1/health` | ✅ Listo |
| 5 | **Pruebas de API** | Postman Collection Runner (`habitapp-api.postman_collection.json`) | ✅ Listo |
| 6 | **Pruebas de sistema (E2E)** | Playwright (`habitapp-web/tests/e2e/`) | ✅ Listo (12 tests) |
| 7 | **Pruebas de carga** | Grafana k6 (`load-test-pr06.k6.js`) | ✅ Listo |
| 8 | **Pruebas de estrés** | Grafana k6 (`stress-test-pr06.k6.js`) | ✅ Listo |
| 9 | **Pruebas de regresión** | Ejecución completa de suites Jest + Playwright + Flutter | ✅ Listo |
| 10 | **Cobertura de código** | Jest Coverage (`--coverage`) y `flutter test --coverage` | ✅ Listo |
| 11 | **Análisis estático de código** | SonarQube Cloud + ESLint + TypeScript + Dart Analyze | ✅ Listo |
| 12 | **Integración continua (CI)** | GitHub Actions + Azure Pipelines (`azure-pipelines.yml`) | ✅ Listo |

---

### Guion hablado paso a paso (1 al 12)

1. **Pruebas unitarias (210 tests):**
   > «Primero vamos con las **pruebas unitarias**: tenemos **210 pruebas automatizadas** repartidas en los 3 repositorios — **130 en `habitapp-api`** (`src/modules/**/*.spec.ts`, 9 suites en Jest), **48 en `habitapp-web`** (`src/**/*.spec.ts(x)`, 5 suites en Jest) y **32 en `habitapp-mobile`** (`test/**/*_test.dart`, 5 suites en Flutter Test).»
   ```bash
   cd /home/kairos/Proyectos/habitapp-api && npm test
   cd /home/kairos/Proyectos/habitapp-web && npm test
   cd /home/kairos/Proyectos/habitapp-mobile && flutter test
   ```

2. **Pruebas de integración:**
   > «Seguimos con las **pruebas de integración** con Jest y Supertest: en `habitapp-api/test/` tenemos `app.e2e-spec.ts`, `admin.e2e-spec.ts` y `coach.e2e-spec.ts`, y en `habitapp-web/tests/integration/web-api.integration.spec.ts` validamos el contrato entre Web y API.»
   ```bash
   cd /home/kairos/Proyectos/habitapp-api && npm run test:e2e
   cd /home/kairos/Proyectos/habitapp-web && npx jest --config tests/integration/jest-integration.config.cjs
   ```

3. **Pruebas de seguridad:**
   > «En **pruebas de seguridad**, las suites `admin.e2e-spec.ts` y `coach.e2e-spec.ts` validan rechazo de tokens inválidos (`401`) y control de acceso por rol RBAC (`403`), y a nivel de base de datos comprobamos que las **34 tablas de Supabase tienen RLS activo** bloqueando consultas anónimas.»

4. **Verificación de disponibilidad:**
   > «Para **verificación de disponibilidad**, abrimos **Swagger UI** en `http://localhost:4000/api/docs` y consultamos el endpoint `/api/v1/health` verificando respuesta `200 OK`.»
   ```bash
   curl -i http://localhost:4000/api/v1/health
   ```

5. **Pruebas de API (Postman):**
   > «Para **pruebas de API**, importamos en **Postman** nuestra colección `habitapp-api/test/postman/habitapp-api.postman_collection.json` y ejecutamos el **Collection Runner**, que valida automáticamente 7 endpoints con aserciones de status HTTP, tiempo de respuesta, JWT y RBAC.»

6. **Pruebas de sistema (E2E):**
   > «En **pruebas de sistema (E2E)** usamos **Playwright** en `habitapp-web/tests/e2e/` (`login.spec.ts`, `habitos.spec.ts`, `perfil.spec.ts`), con **12 flujos completos** ejecutados en navegador real.»
   ```bash
   cd /home/kairos/Proyectos/habitapp-web && npx playwright test --ui-host=127.0.0.1 --ui-port=9323
   ```

7. **Pruebas de carga (k6):**
   > «En **pruebas de carga** usamos **Grafana k6** con `habitapp-api/test/performance/load-test-pr06.k6.js`, simulando hasta 100 usuarios concurrentes con umbrales `p(95) < 800ms` y error `< 1 %`.»
   ```bash
   cd /home/kairos/Proyectos/habitapp-api && k6 run test/performance/load-test-pr06.k6.js
   ```

8. **Pruebas de estrés (k6):**
   > «Y para **pruebas de estrés**, ejecutamos `habitapp-api/test/performance/stress-test-pr06.k6.js` en Grafana k6, llevando el sistema por encima de la carga esperada (50 → 150 → 250 usuarios virtuales) para validar estabilidad y recuperación.»
   ```bash
   cd /home/kairos/Proyectos/habitapp-api && k6 run test/performance/stress-test-pr06.k6.js
   ```

9. **Pruebas de regresión (demostración rápida en vivo con 1 solo archivo — ~0.5 s):**
   > «Las **pruebas de regresión** permiten detectar al instante cuando una modificación rompe funcionalidad que ya servía. Vamos a demostrarlo en vivo en `habitapp-web/src/lib/date-utils.ts`: primero ejecutamos solo ese archivo de prueba en verde, luego introducimos un error intencional quitando el `+ 1` en `date.getMonth() + 1` (línea 9), vemos cómo la prueba falla al instante atrapando el bug, y finalmente revertimos el cambio para confirmar que vuelve a pasar.»
   ```bash
   # 1. Ejecutar solo el archivo de prueba (en verde)
   cd /home/kairos/Proyectos/habitapp-web && npx jest src/lib/date-utils.spec.ts

   # 2. En src/lib/date-utils.ts (línea 9), quitar "+ 1" temporalmente y volver a correr:
   npx jest src/lib/date-utils.spec.ts   # ← Falla inmediatamente (regresión detectada)

   # 3. Revertir y verificar de nuevo en verde:
   git checkout -- src/lib/date-utils.ts && npx jest src/lib/date-utils.spec.ts
   ```

10. **Cobertura de código:**
    > «Para **cobertura de código**, mostramos el reporte nativo de Jest Coverage y Flutter Coverage que mide líneas, ramas y funciones cubiertas.»
    ```bash
    cd /home/kairos/Proyectos/habitapp-api && npm run test:cov
    cd /home/kairos/Proyectos/habitapp-web && npm test -- --coverage
    cd /home/kairos/Proyectos/habitapp-mobile && flutter test --coverage
    ```

11. **Análisis estático de código:**
    > «En **análisis estático**, mostramos el dashboard de **SonarQube Cloud** (Quality Gate Passed) y ejecutamos en vivo `npm run lint` en API y Web y `flutter analyze` en Móvil, todos con cero errores.»

12. **Integración continua (CI):**
    > «Por último, en **Integración Continua (CI)** mostramos nuestros workflows automatizados en **GitHub Actions** (`.github/workflows/`) y **Azure Pipelines** (`azure-pipelines.yml` en los 3 repositorios), que ejecutan lint, build y tests automáticamente en cada push o Pull Request.»
