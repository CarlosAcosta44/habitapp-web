# 📋 Índice Maestro y Lista de Chequeo de Entregables — SENA ADSO Trimestre VI

> **Proyecto Formativo:** Ecosistema **HabitApp** (`habitapp-api` NestJS 11 v1.4.0 + `habitapp-web` Next.js 16 v1.2.0 + `habitapp-mobile` Flutter 3.47 v1.0.0 + Supabase PostgreSQL 15.8)  
> **Ficha:** `3278641` — Tecnólogo en Análisis y Desarrollo de Software (ADSO · CEET SENA)  
> **Autores:** Carlos Mario Acosta Velásquez, Breiner Rodríguez Causil, Nicolás Estiben Crispoca Caicedo y Juan Esteban Díaz Galindo  
> **Instructores:** Víctor Cortés · Javier Yara · Zaida Ojeda

---

## 1. Matriz Oficial de Presentación — Lista de Chequeo Trimestre VI

Esta tabla mapea cada uno de los **6 entregables oficiales de la sustentación del Trimestre VI**, diferenciando los **documentos principales a presentar**, la **demostración en vivo** requerida y los **anexos de soporte**:

| Entregable | Ítem de la Lista de Chequeo SENA | Documentos Principales a Presentar (Links Directos) | Demostración en Vivo / Anexos de Soporte | Estado |
| :---: | :--- | :--- | :--- | :---: |
| **1. Pruebas** | En el proyecto se evidencia que se haya usado alguna técnica de pruebas de software. | • [PR-01: Plan Maestro de Pruebas de Software](./Cap_III_Pruebas/PR-01%20Plan%20Maestro%20de%20Pruebas%20de%20Software.md)<br>• [PR-02: Especificación de Casos de Prueba y Matriz de Trazabilidad](./Cap_III_Pruebas/PR-02%20Especificaci%C3%B3n%20de%20Casos%20de%20Prueba%20y%20Matriz%20de%20Trazabilidad.md)<br>• [PR-07: Registro y Gestión de Defectos (Matriz de Hallazgos)](./Cap_III_Pruebas/PR-07%20Registro%20y%20Gesti%C3%B3n%20de%20Defectos.md) | **✅ Prueba en vivo:** Ejecución de tests unitarios (`Jest` / `flutter test`), integración (`Supertest`) y E2E visual en Playwright (`npx playwright test --ui-host=127.0.0.1 --ui-port=9323`) — ver [Guía de Ejecución](../5-calidad-qa/arquitectura-y-guia-ejecucion-pruebas.md).<br>**Anexos:** [PR-04](./Cap_III_Pruebas/PR-04%20Informe%20de%20Pruebas%20Unitarias%20y%20An%C3%A1lisis%20de%20Cobertura.md), [PR-05](./Cap_III_Pruebas/PR-05%20Informe%20de%20Pruebas%20de%20Integraci%C3%B3n.md), [PR-06](./Cap_III_Pruebas/PR-06%20Informe%20de%20Pruebas%20de%20Sistema.md), [PR-08](./Cap_III_Pruebas/PR-08%20Informe%20de%20Pruebas%20de%20Aceptaci%C3%B3n%20y%20Acta.md) y [PR-09](./Cap_III_Pruebas/PR-09%20Informe%20de%20Cierre%20de%20Pruebas.md). | **100 % Cumplido** |
| **2. Planes** | En el proyecto se evidencia un plan de instalación, plan de respaldo, plan de migración y capacitación. | • **Plan de Instalación:** [DS-02: Plan de Instalación](./Cap_IV_Despliegue/DS-02_Plan_de_Instalacion.md)<br>• **Plan de Respaldo:** [TR-01: Plan de Respaldo y Recuperación](./Cap_V_Transicion/TR-01%20Plan%20de%20Respaldo%20y%20Recuperacion.md)<br>• **Plan de Migración:** [TR-02: Plan de Migración](./Cap_V_Transicion/TR-02%20Plan%20de%20Migracion.md)<br>• **Plan de Capacitación:** [TR-03: Plan de Capacitación](./Cap_V_Transicion/TR-03_Plan_de_Capacitacion.md) | **Anexo:** [TR-04: Informe de Ejecución de la Capacitación](./Cap_V_Transicion/TR-04_Informe_de_Ejecucion_de_la_Capacitacion.md).<br>**Scripts reales ejecutables:** `habitapp-api/scripts/respaldo_bd.sh`, `respaldo_datos_api.mjs` y `respaldo_storage.mjs`. | **100 % Cumplido** |
| **3. Calidad** | En el proyecto se evidencia algún modelo de calidad. | • **Modelo de Calidad:** [MC-01: Modelo de Calidad del Producto de Software](./Cap_I_Modelo_de_Calidad/MC-01_Modelo_de_Calidad_del_Producto.md)<br>• **Código Estático:** [PR-03: Informe de Análisis Estático de Código (SonarQube Cloud)](./Cap_III_Pruebas/PR-03%20Informe%20de%20An%C3%A1lisis%20Est%C3%A1tico%20de%20C%C3%B3digo.md)<br>• **Modelo ISO 25010 (Excel / Matriz):** [Plantilla Diligenciada de Evaluación ISO/IEC 25010 (98,33 % · 35 Preguntas)](./Cap_I_Modelo_de_Calidad/plantilla_evaluacion_iso_25010_habitapp.md) | **Anexo:** [MC-02: Matriz de Verificación de Calidad y RACI](./Cap_I_Modelo_de_Calidad/MC-02_Matriz_de_Verificacion_de_Calidad.md).<br>**Panel en vivo:** SonarQube Cloud (`0` issues en los 3 repositorios). | **100 % Cumplido** |
| **4. Manuales** | En el proyecto se evidencian manuales de instalación, técnico y de usuario. | • **Manual Técnico:** `MN-01_Manual_Tecnico` ([`Cap_VI_Manuales/`](./Cap_VI_Manuales/))<br>• **Manual de Usuario:** `MN-02_Manual_de_Usuario` ([`Cap_VI_Manuales/`](./Cap_VI_Manuales/))<br>• **Manual de Instalación:** [DS-04: Manual de Instalación](./Cap_IV_Despliegue/DS-04_Manual_de_Instalacion.md) | Plantillas `.env.example` documentadas en los 3 repositorios (`habitapp-api`, `habitapp-web` y `habitapp-mobile`). | **`DS-04` Completo** *(Pendiente subir `MN-01` y `MN-02` en `Cap_VI`)* |
| **5. Despliegue** | En el proyecto se evidencia el despliegue del aplicativo según el diseño de la arquitectura en UML *(Diagrama de despliegue o Diagrama de arquitectura de nube)*. | • **Diagrama de Despliegue UML y Nube:** [DS-01: Documento de Arquitectura de Despliegue](./Cap_IV_Despliegue/DS-01_Documento_de_Arquitectura_de_Despliegue.md)<br>• **URLs Productivas:**<br>  - Web (Vercel): `https://habitapp-three.vercel.app/`<br>  - API (Azure App Service): `https://habitapp-api-hnbba0c8cqfvc2hj.chilecentral-01.azurewebsites.net/api/v1/health`<br>  - Base de Datos (Supabase): `https://evewseepikzqstsvrjai.supabase.co` | **✅ Prueba en vivo:** Navegación en vivo en Web Vercel, respuesta `HTTP 200 OK` en Azure App Service, app Android (`app-release.apk`) y RLS en Supabase.<br>**Anexo:** [DS-03: Especificación del Pipeline CI/CD](./Cap_IV_Despliegue/DS-03_Especificacion_del_Pipeline_CICD.md). | **100 % Cumplido** |
| **6. Control de Versiones (CV)** | En el proyecto se evidencia el uso de sistemas de control de versiones. | • **Ramas, Commits y Colaboradores (Evidencia en Vivo):**<br>  - Azure DevOps (`origin`): `https://dev.azure.com/HabitAppOrg/HabitApp/_git/habitapp-api`, `habitapp-web`, `habitapp-mobile`<br>  - GitHub (`github`): `https://github.com/CarlosAcosta44/habitapp-api`, `habitapp-web`, `habitapp-mobile` | **Documentos de respaldo:** [GC-01: Plan de Gestión de Configuración](./Cap_II_Control_de_Versiones/GC-01_Plan_de_Gestion_de_Configuracion_y_Control_de_Versiones.md) y [GC-02: Informe de Evidencias del Repositorio (`891` commits, `85` PRs, 4 colaboradores)](./Cap_II_Control_de_Versiones/GC-02_Informe_de_Evidencias_del_Repositorio.md). | **100 % Cumplido** |

---

## 2. Estructura Oficial por Capítulos (`7-entregables-trimestre-vi/`)

```text
.docs/7-entregables-trimestre-vi/
├── README.md                                  <-- Este índice maestro con la Lista de Chequeo SENA
├── Cap_I_Modelo_de_Calidad/                   <-- Capítulo I: Modelo de Calidad (ISO/IEC 25010:2023)
│   ├── MC-01_Modelo_de_Calidad_del_Producto.md          (Entregable 3 — Modelo de Calidad)
│   ├── MC-02_Matriz_de_Verificacion_de_Calidad.md       (Anexo: Matriz de Verificación y RACI)
│   ├── plantilla_evaluacion_iso_25010_habitapp.md       (Entregable 3 — Excel / Evaluación ISO 25010 + 35 Preguntas)
│   └── imagenes/
├── Cap_II_Control_de_Versiones/               <-- Capítulo II: Gestión de Configuración y Control de Versiones
│   ├── GC-01_Plan_de_Gestion_de_Configuracion_y_Control_de_Versiones.md
│   ├── GC-02_Informe_de_Evidencias_del_Repositorio.md
│   └── imagenes/
├── Cap_III_Pruebas/                           <-- Capítulo III: Pruebas de Software (PR-01 a PR-09 + Assets)
│   ├── PR-01 Plan Maestro de Pruebas de Software.md     (Entregable 1 — Principal)
│   ├── PR-02 Especificación de Casos de Prueba y Matriz de Trazabilidad.md (Entregable 1 — Principal)
│   ├── PR-03 Informe de Análisis Estático de Código.md  (Entregable 3 — Código Estático)
│   ├── PR-04 Informe de Pruebas Unitarias y Análisis de Cobertura.md
│   ├── PR-05 Informe de Pruebas de Integración.md
│   ├── PR-06 Informe de Pruebas de Sistema.md
│   ├── PR-07 Registro y Gestión de Defectos.md          (Entregable 1 — Principal / Matriz de Hallazgos)
│   ├── PR-08 Informe de Pruebas de Aceptación y Acta.md
│   ├── PR-09 Informe de Cierre de Pruebas.md
│   └── assets/
├── Cap_IV_Despliegue/                         <-- Capítulo IV: Arquitectura y Despliegue (DS-01 a DS-04 + Imágenes)
│   ├── DS-01_Documento_de_Arquitectura_de_Despliegue.md (Entregable 5 — Diagrama de Despliegue)
│   ├── DS-02_Plan_de_Instalacion.md                     (Entregable 2 — Plan de Instalación)
│   ├── DS-03_Especificacion_del_Pipeline_CICD.md        (Anexo Entregable 5 — CI/CD)
│   ├── DS-04_Manual_de_Instalacion.md                   (Entregable 4 — Manual de Instalación)
│   └── imagenes/
├── Cap_V_Transicion/                          <-- Capítulo V: Transición y Operación (TR-01 a TR-04 + Imágenes)
│   ├── TR-01 Plan de Respaldo y Recuperacion.md         (Entregable 2 — Plan de Respaldo)
│   ├── TR-02 Plan de Migracion.md                       (Entregable 2 — Plan de Migración)
│   ├── TR-02_Anexo_Ejecucion_Migracion_PostgreSQL.md  (Anexo Entregable 2 — Ejecución real PostgreSQL)
│   ├── TR-03_Plan_de_Capacitacion.md                    (Entregable 2 — Plan de Capacitación)
│   ├── TR-04_Informe_de_Ejecucion_de_la_Capacitacion.md (Anexo Entregable 2 — Ejecución Capacitación)
│   └── imagenes/
├── Cap_VI_Manuales/                           <-- Capítulo VI: Manuales Técnico y de Usuario (MN-01, MN-02)
└── Cap_VII_Cierre/                            <-- Capítulo VII: Acta y Cierre del Proyecto
```
