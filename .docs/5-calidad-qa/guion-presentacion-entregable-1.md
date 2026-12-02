# Guion de Presentación — Entregable 1: Pruebas de Software (HabitApp)

> **Estructura del Entregable 1 (Uno - Pruebas):**
> 1. `PR-01` Plan Maestro de Pruebas
> 2. `PR-02` Especificación de Casos de Prueba y Matriz de Trazabilidad
> 3. `PR-07` Registro y Gestión de Defectos
> 4. `PR-09` Informe de Cierre de Pruebas *(o soporte consolidado de resultados)*
> 5. **Demostración en vivo** de la ejecución de las pruebas en los 3 repositorios.

---

## Parte 1: Guion para Presentar los Documentos (1–2 párrafos por documento)

### 1. `PR-01` — Plan Maestro de Pruebas
> **Ubicación:** `.docs/7-entregables-trimestre-vi/Cap_III_Pruebas/PR-01_Plan_Maestro_de_Pruebas.md`

**Qué decir (memorizable):**
> «Iniciamos con el **PR-01, Plan Maestro de Pruebas**, donde definimos la estrategia integral de aseguramiento de calidad para el ecosistema HabitApp: API en NestJS, aplicación web en Next.js y aplicación móvil en Flutter. En este documento establecimos el alcance funcional y no funcional, los niveles de prueba —unitarias, integración, sistema E2E, rendimiento y seguridad—, así como el entorno de ejecución, los roles responsables y los criterios de entrada y salida.
>
> Todo el plan está alineado con el estándar **ISO/IEC 25010** y exige como criterio de liberación cero defectos críticos o bloqueantes, cobertura automatizada verificable y aprobación del Quality Gate de análisis estático antes de cualquier despliegue a producción.»

---

### 2. `PR-02` — Especificación de Casos de Prueba y Matriz de Trazabilidad
> **Ubicación:** `.docs/7-entregables-trimestre-vi/Cap_III_Pruebas/PR-02_Especificacion_de_Casos_de_Prueba_y_Trazabilidad.md`

**Qué decir (memorizable):**
> «Continuamos con el **PR-02, Especificación de Casos de Prueba y Matriz de Trazabilidad**. Aquí diseñamos cada caso de prueba aplicando técnicas de caja negra y caja blanca —como partición de equivalencia, valores límite y tablas de decisión— especificando precondiciones, datos de entrada, pasos exactos y resultados esperados.
>
> Además, cada caso de prueba cuenta con un identificador único trazado directamente contra las Historias de Usuario y requisitos del sistema, garantizando que los módulos críticos —autenticación, gestión de hábitos, cálculo de rachas, comunidad, entrenador y administración— tengan cobertura real y auditable.»

---

### 3. `PR-07` — Registro y Gestión de Defectos
> **Ubicación:** `.docs/7-entregables-trimestre-vi/Cap_III_Pruebas/PR-07_Registro_y_Gestion_de_Defectos.md`

**Qué decir (memorizable):**
> «En el **PR-07, Registro y Gestión de Defectos**, documentamos el ciclo de vida completo de cada hallazgo detectado durante las pruebas: severidad, prioridad, evidencia de reproducción, causa raíz técnica y verificación de cierre.
>
> Entre las correcciones más relevantes registradas y cerradas se encuentran el refuerzo de Row Level Security (RLS) en las 34 tablas de Supabase, la corrección del cálculo de rachas activas para validar continuidad real de fechas, la sanitización de tipos nulos en reportes móviles y el aislamiento de estado de sesión al cambiar de cuenta. Todos los defectos críticos y mayores quedaron cerrados con prueba de regresión aprobada.»

---

### 4. `PR-09` — Informe de Cierre de Pruebas *(resumen ejecutivo de resultados)*
> **Ubicación:** `.docs/7-entregables-trimestre-vi/Cap_III_Pruebas/PR-09_Informe_de_Cierre_de_Pruebas.md`

**Qué decir (memorizable):**
> «Finalmente, el **PR-09, Informe de Cierre de Pruebas**, consolida las métricas finales de ejecución de todo el ciclo QA: el 100 % de las pruebas automatizadas planificadas pasaron sin fallos, el análisis estático reporta cero errores bloqueantes y la tasa de resolución de defectos críticos alcanzó el 100 %. Con base en estas evidencias, se emite el dictamen favorable para pasar a la demostración en vivo y posterior despliegue.»

---

## Parte 2: Guion de Demostración en Vivo (Ejecución de Pruebas)

> **Orden recomendado en pantalla:** abrir 3 terminales (una en `habitapp-api`, una en `habitapp-web` y una en `habitapp-mobile`) y ejecutar en este orden.

### 1. Pruebas Unitarias (210 pruebas automatizadas en los 3 repositorios)
**Qué decir:**
> «Primero vamos con las **pruebas unitarias**, que suman **210 casos automatizados** repartidos en los tres repositorios:
> - **130 pruebas en el Backend (`habitapp-api`)**, ubicadas en `src/modules/**/services/*.spec.ts`, `src/modules/habits/repositories/records.repository.spec.ts` y `src/modules/coach/coach-qa.spec.ts` (9 suites en Jest). Aquí validamos reglas de negocio, cálculo de rachas, autenticación, entrenador, comunidad, notificaciones y administración.
> - **48 pruebas en la Web (`habitapp-web`)**, ubicadas en `src/components/**/*.spec.tsx`, `src/hooks/useHabitForm.spec.ts` y `src/lib/date-utils.spec.ts` (5 suites en Jest + Testing Library), validando widgets del dashboard, formularios de hábitos, comunidad, reportes y panel admin.
> - **32 pruebas en la App Móvil (`habitapp-mobile`)**, ubicadas en `test/widget_test.dart` y `test/features/**/*_test.dart` (5 suites en Flutter Test), validando onboarding, biometría, notificaciones locales, GPS on-device y progreso diario.»

**Comandos en vivo:**
```bash
# 1. Backend (130 tests)
cd /home/kairos/Proyectos/habitapp-api && npm test

# 2. Frontend Web (48 tests)
cd /home/kairos/Proyectos/habitapp-web && npm test

# 3. Frontend Móvil (32 tests)
cd /home/kairos/Proyectos/habitapp-mobile && flutter test
```

---

### 2. Pruebas de Integración (Backend Supertest + Integración Web-API)
**Qué decir:**
> «Ahora pasamos a las **pruebas de integración**, donde verificamos la comunicación real entre controladores, guards JWT, repositorios y contrato HTTP:
> - En `habitapp-api/test/` tenemos **3 suites E2E/Integración con Supertest** (`app.e2e-spec.ts`, `admin.e2e-spec.ts` y `coach.e2e-spec.ts`), que validan flujos completos de autenticación, protección por rol (`403 Forbidden` / `401 Unauthorized`) y endpoints de entrenador y administración.
> - En `habitapp-web/tests/integration/web-api.integration.spec.ts` tenemos las pruebas de integración del cliente web contra la API.»

**Comandos en vivo:**
```bash
# Integración API (Supertest)
cd /home/kairos/Proyectos/habitapp-api && npm run test:e2e

# Integración Web ↔ API
cd /home/kairos/Proyectos/habitapp-web && npx jest --config tests/integration/jest-integration.config.cjs
```

---

### 3. Pruebas de Sistema / End-to-End (Playwright en navegador real)
**Qué decir:**
> «A continuación mostramos las **pruebas de sistema End-to-End (E2E)** con **Playwright**, ubicadas en `habitapp-web/tests/e2e/` (`login.spec.ts`, `habitos.spec.ts` y `perfil.spec.ts`). Son **12 escenarios completos** en Chromium que simulan a un usuario real haciendo login, creando hábitos, marcando check-ins, verificando la barra de progreso reactiva al 100 %, rachas y perfil.»

**Comando en vivo (modo visual UI para que la instructora vea cada paso):**
```bash
cd /home/kairos/Proyectos/habitapp-web && npx playwright test --ui-host=127.0.0.1 --ui-port=9323
# (O en consola directa: npx playwright test)
```

---

### 4. Pruebas de Rendimiento / Carga (k6)
**Qué decir:**
> «Para las **pruebas no funcionales de rendimiento y carga**, contamos con el script **k6** en `habitapp-api/test/performance/load-test-pr06.k6.js`, que simula usuarios concurrentes contra la API midiendo latencia p95 y tasa de error bajo carga.»

**Comando en vivo (con `habitapp-api` levantado en `localhost:4000`):**
```bash
cd /home/kairos/Proyectos/habitapp-api && k6 run test/performance/load-test-pr06.k6.js
```

---

### 5. Análisis Estático y Seguridad (ESLint, TypeScript, Flutter Analyze y RLS)
**Qué decir:**
> «Por último, demostramos el **análisis estático y controles de seguridad**: ejecutamos `eslint`, `tsc --noEmit` y `flutter analyze` con cero errores en los tres repositorios, y en base de datos tenemos **Row Level Security (RLS)** habilitado en las **34 de 34 tablas** de Supabase, impidiendo acceso no autorizado desde la clave pública (`HTTP 403 / 42501`).»

**Comandos en vivo:**
```bash
cd /home/kairos/Proyectos/habitapp-api && npm run lint
cd /home/kairos/Proyectos/habitapp-web && npx --no-install tsc --noEmit && npm run lint
cd /home/kairos/Proyectos/habitapp-mobile && flutter analyze
```
