# Guía de Semilla de Datos QA / Demostración en Vivo (HabitApp)

Este documento describe cómo poblar la base de datos de **HabitApp** (Supabase PostgreSQL) con un conjunto completo, consistente e idempotente de datos de prueba usando únicamente **3 cuentas existentes** (una por cada rol: **Usuario**, **Entrenador** y **Administrador**).

---

## 1. Ubicación del Script

- **Script SQL:** `habitapp-api/scripts/seed_qa_demo.sql`
- **Propiedad clave:** Es **100% idempotente** (`IF NOT EXISTS`), por lo que puede ejecutarse tantas veces como se necesite sin duplicar hábitos, retos, rutinas ni foros.

---

## 2. Cómo Ejecutarlo (Paso a Paso)

1. Registra (o identifica) **3 cuentas** ya creadas en HabitApp (vía correo o Google):
   - 1 cuenta para rol **Usuario** (ej. `usuario.demo@habitapp.com`)
   - 1 cuenta para rol **Entrenador** (ej. `entrenador.demo@habitapp.com`)
   - 1 cuenta para rol **Administrador** (ej. `admin.demo@habitapp.com`)
2. Abre `habitapp-api/scripts/seed_qa_demo.sql` y edita **únicamente** las 3 líneas al inicio del bloque `DECLARE`:
   ```sql
   v_email_usuario    TEXT := 'tu_usuario@correo.com';
   v_email_entrenador TEXT := 'tu_entrenador@correo.com';
   v_email_admin      TEXT := 'tu_admin@correo.com';
   ```
3. Entra al **Supabase Dashboard** → **SQL Editor** → **New query**.
4. Pega el script modificado y haz clic en **Run**.
5. Verifica en la pestaña *Messages* el mensaje:
   `✅ Seed QA completado exitosamente para Usuario (...), Entrenador (...) y Admin (...).`

---

## 3. Qué Datos Crea el Script

| Módulo | Datos generados | Qué permite probar |
| :--- | :--- | :--- |
| **Roles y Perfiles** | Asigna rol `Usuario`, `Entrenador` y `Administrador`; activa estado `Activo`, completa `genero`, `fechanacimiento` y puntos iniciales; crea registros en `seguimiento.entrenadores` y `gestion.administradores`. | Acceso diferenciado por rol en Web y Móvil, sin bloqueo en `/completar-perfil`. |
| **Hábitos y Rachas** | 4 hábitos activos (*Beber 2L de agua*, *Rutina de ejercicio 30 min*, *Leer 20 páginas*, *Meditación guiada 10 min*) + 1 hábito archivado (*Reducir café nocturno*) + registros completados en los últimos 5 días. | Check-in diario, barra de progreso, cálculo real de racha activa, hábitos archivados, heatmap y reporte PDF. |
| **Entrenador y Rutinas** | Vincula `Usuario ↔ Entrenador` en `seguimiento.usuario_entrenador`, crea 2 plantillas de rutinas (*Plan Energía Matutina 21 Días*, *Desconexión Digital Nocturna*) y asigna 1 al alumno. | Portal del Entrenador (Web y Móvil), ver progreso del alumno, asignar/crear rutinas, enviar recomendaciones y tarjeta de *Acompañamiento Profesional* en Ajustes. |
| **Comunidad y Retos** | 2 retos activos (1 inscrito + 1 disponible), 2 foros comunitarios (uno con comentario del entrenador y otro listo para prueba de moderación). | Carrusel de «Tus retos» en Dashboard (solo inscritos), exploración e inscripción en retos, foros, comentarios y likes. |
| **Notificaciones y Admin** | 1 notificación no leída para el usuario y múltiples usuarios/foros listos para gobernanza. | Bandeja de notificaciones, cambio de rol/suspensión de usuarios y moderación de foros desde el Panel de Administración. |

---

## 4. Checklist Rápido de Pruebas por Rol

1. **Rol Usuario:** Iniciar sesión → verificar 4 hábitos + racha viva + 1 reto en «Tus retos» → marcar un hábito → abrir **Progreso y Métricas** (gráficas + PDF) → ir a **Comunidad** (foros, retos y especialistas) → ir a **Ajustes** (ver entrenador vinculado y Políticas/Condiciones).
2. **Rol Entrenador:** Abrir **Portal del Entrenador** → verificar alumno asignado → consultar su progreso → enviar recomendación → crear o asignar una rutina.
3. **Rol Administrador:** Abrir **Panel de Administración** → revisar KPIs en **Resumen** → buscar/cambiar rol o estado en **Usuarios** → eliminar el *«Hilo de prueba para moderación QA»* en **Moderación**.

