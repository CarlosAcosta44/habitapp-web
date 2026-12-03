![Logo SENA](./imagenes/logo_sena.png)

# CAPÍTULO VI · MN-02 — Manual de Usuario

> **Servicio Nacional de Aprendizaje — SENA**  
> Centro de Electricidad, Electrónica y Telecomunicaciones — CEET  
> Tecnólogo en Análisis y Desarrollo de Software (ADSO) · Trimestre 6  
> *Guía de uso del sistema organizada por rol — versión web y móvil*  
> **FASE: EJECUCIÓN**

---

## Ficha del documento

| Campo | Valor |
| :--- | :--- |
| **Proyecto formativo** | HabitApp — plataforma de seguimiento de hábitos, gamificación y comunidad (API NestJS v1.5.0 + app móvil Flutter v1.1.0 + web Next.js v1.0.0) |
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
| 0.1 | 30/10/2026 | Juan Esteban Diaz Galindo | Creación del documento a partir de la plantilla y de la interfaz web de HabitApp. Sección móvil pendiente. |
| 0.2 | 16/11/2026 | Juan Esteban Diaz Galindo | Incorporación de capturas reales y de los pasos de la aplicación móvil Flutter (HabitAppFrontend). |
| 1.0 | 30/11/2026 | Carlos Mario Acosta Velásquez, Juan Esteban Díaz Galindo, Breiner Rodríguez Causil y Nicolás Estiben Crispoca Caicedo | Versión aprobada. |

### Revisión y aprobación

| Rol | Nombre | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| Elaboró (aprendiz / equipo) | Juan Esteban Díaz Galindo | ![Firma Juan Esteban Díaz Galindo](./imagenes/firma_juan_diaz.jpeg) | 16/11/2026 |
| Revisó (líder técnico / Scrum Master) | Carlos Mario Acosta Velásquez (Tech Lead) | ![Firma Carlos Mario Acosta Velásquez](./imagenes/firma_carlos_acosta.png) | 30/11/2026 |

### Ubicación en el paquete documental

| Campo | Detalle |
| :--- | :--- |
| **Documento que lo precede** | MN-01 Manual técnico |
| **Documento que lo sucede** | CI-01 Informe consolidado de calidad |
| **Norma / referente principal** | ISO/IEC/IEEE 26514:2022 (Diseño y desarrollo de información para usuarios) |

---

## Contenido

* [1. Introducción](#1-introducción)
  * [1.1 ¿Cómo usar este manual?](#11-cómo-usar-este-manual)
  * [1.2 Roles y permisos](#12-roles-y-permisos)
* [2. Requisitos para usar el sistema](#2-requisitos-para-usar-el-sistema)
* [3. Funciones comunes a todos los roles](#3-funciones-comunes-a-todos-los-roles)
  * [3.1 Ingresar al sistema](#31-ingresar-al-sistema)
  * [3.2 Recuperar la contraseña](#32-recuperar-la-contraseña)
  * [3.3 Navegación general](#33-navegación-general)
  * [3.4 Editar perfil y cerrar sesión](#34-editar-perfil-y-cerrar-sesión)
* [4. Manual del Administrador](#4-manual-del-administrador)
  * [4.1 Consultar el estado general del sistema y descargar el registro de auditoría](#41-consultar-el-estado-general-del-sistema-y-descargar-el-registro-de-auditoría)
  * [4.2 Cambiar el rol de un usuario](#42-cambiar-el-rol-de-un-usuario)
  * [4.3 Suspender o reactivar la cuenta de un usuario](#43-suspender-o-reactivar-la-cuenta-de-un-usuario)
  * [4.4 Moderar foros y comentarios de la comunidad](#44-moderar-foros-y-comentarios-de-la-comunidad)
* [5. Manual del Entrenador](#5-manual-del-entrenador)
  * [5.1 Vincular y gestionar alumnos (pupilos)](#51-vincular-y-gestionar-alumnos-pupilos)
  * [5.2 Crear y administrar plantillas de rutinas](#52-crear-y-administrar-plantillas-de-rutinas)
  * [5.3 Asignar una rutina a un alumno](#53-asignar-una-rutina-a-un-alumno)
  * [5.4 Consultar el progreso del alumno y enviar recomendaciones](#54-consultar-el-progreso-del-alumno-y-enviar-recomendaciones)
* [6. Manual del Usuario final](#6-manual-del-usuario-final)
  * [6.1 Las tareas principales del usuario final](#61-las-tareas-principales-del-usuario-final)
  * [6.2 Particularidades de la aplicación móvil](#62-particularidades-de-la-aplicación-móvil)
* [7. Preguntas frecuentes](#7-preguntas-frecuentes)
* [8. Soporte](#8-soporte)
* [9. Glosario](#9-glosario)

---

---

## 1. Introducción

Este manual explica, en lenguaje sencillo y paso a paso, cómo utilizar **HabitApp** para registrar sus hábitos diarios, hacer seguimiento a su progreso, participar en la comunidad o desempeñar funciones de acompañamiento y administración. Está organizado según su rol en la plataforma para que solo deba consultar la sección general y la correspondiente a su perfil.

*(Nota: este manual cubre de forma unificada la aplicación web desplegada en `https://habitapp-three.vercel.app` y la aplicación móvil nativa en Flutter `habitapp-mobile` para los tres roles: Usuario, Entrenador y Administrador.)*

### 1.1 ¿Cómo usar este manual?

En HabitApp existen **tres roles reales**: **Administrador**, **Entrenador** y **Usuario**. *(El sistema no cuenta con un rol llamado "Operador"; el rol intermedio real es **Entrenador**).*

| Si usted es… | Lea las secciones |
| :--- | :--- |
| **Administrador** | 2, 3 y 4 *(y 5 o 6 si también usa las vistas de Entrenador o de hábitos propios)* |
| **Entrenador** | 2, 3 y 5 *(y 6 si también gestiona sus propios hábitos)* |
| **Usuario final (`Usuario`)** | 2, 3 y 6 |

### 1.2 Roles y permisos

![Figura 1. Módulos disponibles por rol](./imagenes/MN-02_figura1_modulos_por_rol.png)

*Figura 1. Módulos disponibles por rol*

**Tabla 1. Matriz de permisos**

Basada en las reglas de acceso del sistema:

| Funcionalidad | Administrador | Entrenador | Usuario final (Usuario) |
| :--- | :--- | :--- | :--- |
| Gestionar usuarios (listar, cambiar rol, suspender/reactivar) | ✔ |  |  |
| Moderar foros y comentarios de la comunidad | ✔ |  |  |
| Vincular/desvincular alumnos y monitorear su progreso | ✔ | ✔ |  |
| Crear, editar y asignar rutinas a alumnos | ✔ | ✔ |  |
| Enviar recomendaciones a alumnos | ✔ | ✔ |  |
| Crear, completar, editar, archivar y eliminar hábitos propios | ✔ | ✔ | ✔ |
| Consultar progreso, métricas y tabla de líderes (ranking) | ✔ | ✔ | ✔ |
| Participar en foros, retos y compartir/clonar hábitos | ✔ | ✔ | ✔ |
| Vincular o desvincular un entrenador para sí mismo | ✔ | ✔ | ✔ |
| Editar perfil, contraseña y cerrar sesión | ✔ | ✔ | ✔ |

---

## 2. Requisitos para usar el sistema

| Plataforma | Requisito |
| :--- | :--- |
| **Web** | Navegador web actualizado (Google Chrome, Microsoft Edge, Mozilla Firefox o Safari) con cookies y JavaScript habilitados, y conexión estable a Internet. |
| **Móvil (App Flutter)** | Dispositivo Android 8.0 (API 26) o superior con al menos 120 MB de espacio libre, Google Play Services (para inicio de sesión con Google) y conexión a Internet. *(La versión web también cuenta con diseño adaptable para navegadores móviles).* |
| **Cuenta** | Cuenta registrada en la plataforma (mediante `/register` o asignada por el administrador) en estado **Activo** con correo electrónico y contraseña válidos. |

---

## 3. Funciones comunes a todos los roles

### 3.1 Ingresar al sistema

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Acceder a su cuenta personal de HabitApp para comenzar a usar las funciones de su rol. |
| **Dónde** | Web: ruta `/login` · Móvil: pantalla **Iniciar sesión** (con correo/contraseña o botón **Continuar con Google**). |
| **Requisitos previos** | Tener una cuenta registrada y activa (si aún no tiene cuenta, puede crearla desde el enlace **Créala aquí** en `/register`, siguiendo los dos pasos de registro y aceptando la Política de Privacidad y los Términos de Servicio). |

**Pasos:**

1. Abra HabitApp en su navegador e ingrese a la pantalla **Iniciar sesión**.
2. Escriba su dirección de correo en el campo **Correo electrónico** (ejemplo mostrado en pantalla: `ejemplo@habit.app`).
3. Escriba su clave en el campo **Contraseña** (puede pulsar el ícono del ojo si desea verificar lo que escribió).
4. Haga clic en el botón **Iniciar sesión**.

> *[CAPTURA 1: Pantalla web de inicio de sesión (/login) resaltando los campos "Correo electrónico", "Contraseña" y el botón "Iniciar sesión".]*

*(Si aún no tiene cuenta, haga clic en **Créala aquí**, complete **Nombre**, **Apellidos**, **Correo electrónico**, **Contraseña** y opcionalmente **Fecha de nacimiento**, pulse **Continuar**, seleccione género en **Hombre** o **Mujer**, elija al menos un hábito inicial, marque **Acepto la Política de Privacidad y los Términos de Servicio de HabitApp.** y pulse **Finalizar registro**).*

> *[CAPTURA 2: Pantalla web de registro (/register) en el paso 1 y paso 2 resaltando "Continuar", selección de hábitos y "Finalizar registro".]*

**Resultado esperado:** El sistema valida sus credenciales e ingresa automáticamente a su panel principal en `/habitos`.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `Credenciales inválidas` / `Correo o contraseña inválidos.` | El correo no existe o la contraseña escrita es incorrecta. | Verifique que el correo esté bien escrito y revise mayúsculas/minúsculas. Si la olvidó, use **¿Olvidé mi contraseña?**. |
| `Tu cuenta se encuentra suspendida. Contacta al administrador.` | Un administrador suspendió temporalmente su cuenta. | Comuníquese con el administrador o soporte para solicitar la reactivación. |
| `La contraseña debe tener al menos 8 caracteres` *(al iniciar sesión)* / `La contraseña debe tener al menos 6 caracteres` *(al registrarse)* | La clave ingresada es más corta que el mínimo validado por el formulario. | Escriba su contraseña completa cumpliendo la longitud requerida. |
| `Elige al menos un hábito para empezar` *(en registro)* | Intentó finalizar el registro sin seleccionar ningún hábito inicial en el paso 2. | Haga clic en al menos una tarjeta de hábito antes de presionar **Finalizar registro**. |
| `No se pudo iniciar sesión con Google.` | El usuario cerró el selector de cuentas o el correo no pudo validarse. | Reintente con el botón **Continuar con Google** o ingrese con su correo electrónico y contraseña. |

### 3.2 Recuperar la contraseña

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Restablecer su contraseña por medio de un enlace enviado a su correo electrónico cuando no recuerda su clave actual. |
| **Dónde** | Web: rutas `/forgot-password` y `/update-password` · Móvil: enlace **¿Olvidaste tu contraseña?** en la pantalla de inicio de sesión. |
| **Requisitos previos** | Tener acceso a la bandeja de entrada del correo electrónico con el que registró su cuenta en HabitApp. |

**Pasos:**

1. En la pantalla **Iniciar sesión**, haga clic en el enlace **¿Olvidé mi contraseña?**.
2. En la pantalla **Recuperar contraseña**, escriba su correo en el campo **Correo electrónico asociado**.
3. Haga clic en el botón **Enviar enlace de recuperación**.

> *[CAPTURA 3: Pantalla web "Recuperar contraseña" (/forgot-password) resaltando el campo "Correo electrónico asociado" y el botón "Enviar enlace de recuperación".]*

4. Revise su correo electrónico y abra el mensaje **"Recuperación de contraseña — HabitApp"** (el enlace tiene una validez de **15 minutos**).
5. Haga clic en el botón **Restablecer mi contraseña** del correo para abrir la pantalla **Nueva contraseña** (`/update-password`).
6. Escriba su nueva clave (mínimo 6 caracteres) en el campo **Nueva contraseña** y repítala exactamente en **Confirmar nueva contraseña**.
7. Presione el botón **Restablecer contraseña**.

> *[CAPTURA 4: Pantalla web "Nueva contraseña" (/update-password) resaltando los campos "Nueva contraseña", "Confirmar nueva contraseña" y el botón "Restablecer contraseña".]*

**Resultado esperado:** Tras enviar la solicitud verá el mensaje *“Revisa tu correo para continuar con el restablecimiento de contraseña.”*; una vez guardada la nueva clave, volverá a `/login` con el aviso *“Contraseña actualizada exitosamente. Inicia sesión con tu nueva clave.”*.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `El enlace de recuperación no es válido o está incompleto. Por favor solicita un nuevo enlace desde tu correo.` | Abrió `/update-password` sin el código de recuperación en la dirección web. | Presione **Solicitar nuevo enlace** e ingrese su correo nuevamente en `/forgot-password`. |
| `El enlace expiró o es inválido` | Pasaron más de 15 minutos desde que solicitó el correo o el enlace ya fue alterado. | Regrese a `/forgot-password` y genere un nuevo enlace de recuperación. |
| `La contraseña debe tener al menos 6 caracteres.` | La nueva clave tiene menos de 6 caracteres. | Escriba una contraseña de 6 o más caracteres. |
| `Las contraseñas no coinciden` | El texto de **Nueva contraseña** y **Confirmar nueva contraseña** es diferente. | Verifique ambos campos para que sean idénticos antes de pulsar **Restablecer contraseña**. |

### 3.3 Navegación general

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Reconocer las zonas de la interfaz principal para desplazarse entre módulos, consultar alertas y cambiar la apariencia visual. |
| **Dónde** | Web: panel principal autenticado (`/habitos` y menú lateral/inferior) · Móvil: barra inferior (**Hábitos**, **Comunidad**, botón central **`+`**, **Progreso**, **Ajustes**) y accesos por rol en el encabezado. |
| **Requisitos previos** | Haber iniciado sesión en el sistema. |

**Pasos:**

1. Ubique la **barra lateral izquierda** (en pantallas de escritorio) o la **barra inferior** (en navegadores móviles).
2. Use el botón principal **Nuevo Hábito** (o el botón central **+** en móvil) para abrir rápidamente el creador de hábitos desde cualquier sección.
3. Desplácese por las secciones disponibles según su rol:
   * **Hábitos** (`/habitos`): vista diaria de sus hábitos, progreso y racha.
   * **Comunidad** (`/comunidad`): foros, retos, artículos, hábitos compartidos y especialistas.
   * **Progreso y Métricas** (`/reportes`): estadísticas, mapa de actividad y exportación de reporte.
   * **Ajustes** (`/ajustes`): preferencias de tema, sonido, seguridad, entrenadores vinculados y ayuda.
   * **Entrenador** (`/entrenador`, visible para `Entrenador` y `Administrador`): gestión de clientes y rutinas.
   * **Administrador** (`/admin`, visible solo para `Administrador`): panel operativo, usuarios y moderación.
4. En la parte superior de la barra lateral encontrará el ícono de **campana de notificaciones** y el botón **Minimizar barra lateral**; en la parte inferior encontrará el selector **Modo Oscuro / Modo Claro**, la tarjeta con su nombre y rol (enlace a **Ver perfil**), el ícono de **Ayuda y Soporte** y el botón **Cerrar sesión**.

> *[CAPTURA 5: Vista principal del dashboard (/habitos) en escritorio señalando 1) barra lateral y botón "Nuevo Hábito", 2) campana de notificaciones, 3) área principal de trabajo y 4) tarjeta de perfil y "Cerrar sesión".]*

**Resultado esperado:** Al seleccionar cualquier opción del menú, el área central carga de inmediato el módulo correspondiente y marca la opción activa en color violeta.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `Acceso Restringido — Error 403: Forbidden` | Intentó ingresar directamente por URL a `/admin` o `/entrenador` sin tener los permisos de ese rol. | Haga clic en **Volver a HabitApp** o **Volver a Mis Hábitos** para regresar a su espacio autorizado. |
| Redirección automática a `/login` | Su sesión expiró o no ha iniciado sesión. | Inicie sesión nuevamente con su correo y contraseña. |

### 3.4 Editar perfil y cerrar sesión

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Actualizar sus datos personales, foto de perfil o contraseña, y finalizar su sesión de forma segura. |
| **Dónde** | Web: `/perfil/editar` (accesible desde su tarjeta de perfil en `/perfil`) y botón de salida en la barra lateral o en `/ajustes`. |
| **Requisitos previos** | Haber iniciado sesión. |

**Pasos:**

1. Haga clic en su nombre en la parte inferior de la barra lateral para ir a **Perfil** (`/perfil`), y luego seleccione editar perfil para abrir `/perfil/editar`.
2. Si desea cambiar su fotografía, haga clic sobre la imagen circular actual (o en el botón de cámara **Subir foto de perfil**) y seleccione una imagen PNG, JPG o WEBP de máximo 5 MB.
3. En la sección **Información Personal**, actualice según necesite los campos **Nombre**, **Apellido**, **Teléfono móvil**, **Género** o **Fecha de nacimiento** *(el campo **Correo Electrónico Vinculado** es de **Solo lectura**)*.
4. Haga clic en el botón **Guardar Cambios** en la barra inferior del formulario (o en **Descartar cambios** para cancelar).

> *[CAPTURA 6: Pantalla "Editar Perfil" (/perfil/editar) resaltando la foto de perfil, los campos de "Información Personal" y el botón "Guardar Cambios".]*

5. *(Opcional)* Para cambiar su clave dentro de su sesión, baje hasta la sección **Acceso y Seguridad**, escriba su **Contraseña Actual**, su **Nueva Contraseña**, repítala en **Confirmar Nueva Contraseña** y haga clic en **Actualizar Contraseña**.
6. Para salir del sistema en cualquier momento, presione el ícono **Cerrar sesión** en la esquina inferior izquierda de la barra lateral (o en el panel `/ajustes`).

> *[CAPTURA 7: Sección "Acceso y Seguridad" en /perfil/editar y botón "Cerrar sesión" en la barra lateral.]*

**Resultado esperado:** Al guardar cambios verá **¡Guardado con éxito!** y será redirigido a `/perfil`; al cerrar sesión se borrarán sus credenciales activas y volverá a la pantalla `/login`.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `El almacenamiento de avatares está en mantenimiento.` / `Error al subir la imagen` | El archivo supera 5 MB, tiene un formato distinto a PNG/JPG/WEBP o hubo un fallo de carga. | Elija una imagen PNG, JPG o WEBP que pese 5 MB o menos e intente de nuevo. |
| `La nueva contraseña debe tener al menos 6 caracteres.` | La nueva clave ingresada en **Acceso y Seguridad** es demasiado corta. | Ingrese una contraseña de mínimo 6 caracteres (idealmente incluyendo números o símbolos). |
| `Las contraseñas nuevas no coinciden.` | El campo **Nueva Contraseña** y **Confirmar Nueva Contraseña** son distintos. | Escriba exactamente la misma clave en ambos campos. |

---

## 4. Manual del Administrador

El rol **Administrador** tiene acceso exclusivo al menú **Administrador** en la barra lateral (`/admin`), el cual incluye las pestañas superiores **Panel de Control**, **Gestión de Usuarios y Roles** y **Centro de Moderación**.

### 4.1 Consultar el estado general del sistema y descargar el registro de auditoría

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Visualizar los indicadores globales de usuarios y descargar un archivo JSON con el resumen de auditoría del sistema. |
| **Dónde** | Web: `/admin` (**Panel de Control Operativo**) · Móvil: ícono de escudo en el encabezado o sección **Paneles de Gestión → Panel de Administración** en **Ajustes** (`/admin`). |
| **Requisitos previos** | Tener sesión iniciada con rol `Administrador`. |

**Pasos:**

1. En la barra lateral izquierda, haga clic en **Administrador**.
2. Revise los indicadores de usuarios registrados, cuentas activas, cuentas suspendidas, entrenadores y actividad en el **Panel de Control Operativo**.
3. Si necesita un respaldo rápido del estado actual, haga clic en el botón **Descargar Log de Auditoría** en la esquina superior derecha.

> *[CAPTURA 8: Pantalla "Panel de Control Operativo" (/admin) como Administrador resaltando las pestañas superiores de AdminSubNav y el botón "Descargar Log de Auditoría".]*

**Resultado esperado:** El botón cambiará brevemente a **¡Log Descargado!** y su navegador descargará un archivo `.json` con las métricas y actividades recientes.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `Acceso Restringido` (`Error 403: Forbidden`) | La cuenta con la que ingresó no tiene rol `Administrador`. | Solicite a otro administrador que verifique su rol o cierre sesión e ingrese con una cuenta administradora. |

### 4.2 Cambiar el rol de un usuario

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Promover o ajustar el rol de otro usuario entre Usuario Estándar, Entrenador Certificado y Administrador Master. |
| **Dónde** | Web: `/admin/usuarios` (**Gestión de Usuarios y Roles**). |
| **Requisitos previos** | Tener rol `Administrador`. No puede modificar su propio rol por seguridad. |

**Pasos:**

1. Desde el menú superior de administración, haga clic en **Gestión de Usuarios y Roles** (`/admin/usuarios`).
2. Localice al usuario mediante el buscador (o los filtros de rol/estado).
3. En la fila del usuario, haga clic en la insignia de su rol actual (**Editar**) o en el botón **Rol** en la columna **Acciones**.
4. En la ventana **Modificar Rol de Usuario**, seleccione una de las tres opciones: **Usuario Estándar**, **Entrenador Certificado** o **Administrador Master**.
5. Haga clic en **Guardar Cambios**.

> *[CAPTURA 9: Pantalla "Gestión de Usuarios y Roles" (/admin/usuarios) resaltando la barra de búsqueda, filtros y el botón "Rol" en una fila de usuario.]*

> *[CAPTURA 10: Modal "Modificar Rol de Usuario" resaltando las opciones de rol y el botón "Guardar Cambios".]*

**Resultado esperado:** Aparecerá una notificación indicando *“Rol de [Nombre] actualizado a [Nuevo Rol].”* y la tabla mostrará el nuevo rol de inmediato.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `Por seguridad no puedes cambiar tu propio rol de administrador.` | Intentó cambiar el rol de la misma cuenta con la que inició sesión. | Si requiere cambiar el rol de esa cuenta, la acción debe realizarla otro usuario administrador. |
| `No se pudo actualizar el rol.` | Error de comunicación con el servidor o datos inválidos. | Recargue la lista de usuarios e intente guardar nuevamente. |

### 4.3 Suspender o reactivar la cuenta de un usuario

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Bloquear temporalmente el acceso de un usuario por incumplimiento o reactivar una cuenta previamente suspendida. |
| **Dónde** | Web: `/admin/usuarios`. |
| **Requisitos previos** | Tener rol `Administrador`. No puede cambiar el estado de su propia cuenta. |

**Pasos:**

1. Ingrese a **Gestión de Usuarios y Roles** (`/admin/usuarios`).
2. Busque la cuenta objetivo y revise su columna **Estado de Cuenta** (`Activo` o `Suspendido`).
3. Haga clic sobre la etiqueta de estado o sobre el botón **Suspender** (si está activo) o **Reactivar** (si está suspendido) en la columna **Acciones**.
4. *(Opcional)* Si necesita un listado externo de los usuarios filtrados, utilice la opción de exportación CSV disponible en la vista.

> *[CAPTURA 11: Tabla de usuarios en /admin/usuarios resaltando los botones "Suspender" / "Reactivar" y la columna "Estado de Cuenta".]*

**Resultado esperado:** El sistema muestra el aviso *“Cuenta de [Nombre] suspendida.”* o *“Cuenta de [Nombre] reactivada.”* y actualiza la insignia de estado. Un usuario suspendido no podrá iniciar sesión hasta ser reactivado.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `No puedes cambiar el estado de tu propia cuenta` | Intentó suspender o modificar su propio usuario administrador. | Realice la acción únicamente sobre cuentas de terceros. |
| `No se pudo cambiar el estado de la cuenta.` | Fallo de red o sesión expirada. | Verifique su conexión o recargue la página e intente de nuevo. |

### 4.4 Moderar foros y comentarios de la comunidad

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Eliminar hilos de foro o comentarios inapropiados y gestionar reportes de convivencia en la comunidad. |
| **Dónde** | Web: `/admin/moderacion` (**Centro de Moderación Comunitaria**). |
| **Requisitos previos** | Tener rol `Administrador`. |

**Pasos:**

1. Haga clic en la pestaña **Centro de Moderación** (`/admin/moderacion`).
2. Cambie entre las pestañas disponibles para revisar reportes pendientes o la lista de foros activos de la comunidad.
3. Para eliminar un hilo de foro directamente, seleccione la acción de eliminar sobre el hilo y confirme el mensaje *“¿Estás seguro de eliminar este hilo y todos sus comentarios?”*.
4. Si revisa un reporte de incidencia, puede eliminar el contenido reportado, desestimar el reporte o suspender preventivamente al autor.

> *[CAPTURA 12: Pantalla "Centro de Moderación Comunitaria" (/admin/moderacion) resaltando las pestañas de moderación y el botón de eliminar hilo/contenido.]*

**Resultado esperado:** El hilo o comentario desaparece de la comunidad (junto con sus comentarios y reacciones asociadas en el caso de foros) y aparece la confirmación *“Hilo del foro eliminado correctamente.”* o *“Contenido eliminado y reporte #[id] resuelto.”*.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `No se pudo eliminar el hilo.` / `No se pudo eliminar el contenido.` | El foro o comentario ya había sido eliminado o falló la conexión con el servidor. | Actualice la página para comprobar si el elemento sigue existiendo. |

---

## 5. Manual del Entrenador

**Nota sobre nombres de rol:** En HabitApp **no existe el rol "Operador"**. El rol real encargado de acompañar usuarios, crear plantillas de rutinas, asignarlas y hacer seguimiento es **Entrenador**. Los usuarios con rol `Administrador` también tienen acceso a este portal.

### 5.1 Vincular y gestionar alumnos (pupilos)

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Asociar nuevos alumnos a su lista de seguimiento o desvincular aquellos que hayan finalizado su acompañamiento. |
| **Dónde** | Web: `/entrenador` (**Portal del Entrenador**). |
| **Requisitos previos** | Tener rol `Entrenador` o `Administrador`. |

**Pasos:**

1. Haga clic en **Entrenador** en la barra lateral izquierda para abrir el **Portal del Entrenador**.
2. Presione el botón **Vincular Alumno** (o **Vincular Alumno Ahora** si aún no tiene pupilos).
3. En la ventana **Vincular Nuevo Pupilo**, busque al usuario en la lista de disponibles y presione **Vincular**.
4. Para localizar un alumno ya vinculado, use la barra **Buscar cliente por nombre o correo...** en la pestaña **Mis Clientes**.
5. Si necesita finalizar la relación con un alumno, haga clic en el ícono de desvincular (**Desvincular pupilo**) en su tarjeta.

> *[CAPTURA 13: Pantalla "Portal del Entrenador" (/entrenador) resaltando los KPIs superiores, la pestaña "Mis Clientes" y el botón "Vincular Alumno".]*

> *[CAPTURA 14: Modal "Vincular Nuevo Pupilo" en /entrenador resaltando la lista de usuarios y el botón "Vincular".]*

**Resultado esperado:** El alumno aparecerá inmediatamente en **Mis Clientes** con sus métricas de racha actual, hábitos completados hoy y porcentaje de adherencia.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `Este usuario ya está vinculado como tu pupilo.` | El usuario seleccionado ya forma parte de su lista de clientes. | Búsquelo directamente en la pestaña **Mis Clientes**. |
| `No hay usuarios disponibles sin asignar en este momento.` | Todos los usuarios elegibles ya están vinculados o no existen registros disponibles. | Cierre la ventana con **Cerrar** o verifique si el alumno ya aparece en **Mis Clientes**. |
| `Perfil de entrenador no encontrado para este usuario` | La cuenta tiene el rol, pero no tiene registro asociado en la tabla de entrenadores. | Contacte al administrador del sistema para validar su perfil de entrenador. |

### 5.2 Crear y administrar plantillas de rutinas

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Diseñar plantillas reutilizables con uno o varios hábitos diarios para asignarlas posteriormente a sus alumnos. |
| **Dónde** | Web: `/entrenador` (botón **Nueva Rutina** y pestaña **Gestión de Rutinas**). |
| **Requisitos previos** | Tener rol `Entrenador` o `Administrador`. |

**Pasos:**

1. En el **Portal del Entrenador** (`/entrenador`), haga clic en el botón **Nueva Rutina** (o **Crear Nueva Rutina Base** en la columna derecha **Biblioteca de Rutinas**).
2. En la ventana **Crear Rutina Base**, complete:
   * **Título / Objetivo de la Rutina** (ej. *Protocolo de Enfoque Matutino*).
   * **Categoría** (`Salud Mental`, `Ejercicio`, `Nutrición`, `Sueño`, `Hidratación` o `Productividad`).
   * **Nivel** (`Principiante`, `Intermedio` o `Avanzado`) y **Duración (días)**.
   * **Descripción del Protocolo**.
3. En **Hábitos Diarios Incluidos en la Rutina**, escriba el nombre de cada hábito (máximo 45 caracteres) y haga clic en **+ Añadir** *(si no agrega ninguno, el sistema creará automáticamente un hábito con el título de la rutina al asignarla)*.
4. Presione **Guardar Plantilla**.
5. Para editar, clonar o eliminar una rutina existente, vaya a la pestaña **Gestión de Rutinas** o a la **Biblioteca de Rutinas** y use los íconos **Editar plantilla**, **Clonar** o **Eliminar plantilla**.

> *[CAPTURA 15: Modal "Crear Rutina Base" en /entrenador resaltando los campos de título, nivel, "+ Añadir" hábito y el botón "Guardar Plantilla".]*

**Resultado esperado:** La plantilla queda guardada en **Gestión de Rutinas** con la etiqueta **Listo para asignar**.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| Botón **Guardar Plantilla** deshabilitado | El campo **Título / Objetivo de la Rutina** está vacío. | Escriba un título válido para habilitar el botón. |
| `Routine not found or not owned by trainer` | Intentó modificar o eliminar una rutina que no pertenece a su perfil de entrenador. | Verifique que esté editando una rutina creada desde su cuenta. |

### 5.3 Asignar una rutina a un alumno

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Copiar los hábitos de una plantilla de rutina directamente en el perfil activo de un alumno vinculado. |
| **Dónde** | Web: `/entrenador` (botón **Asignar** en la tarjeta del cliente) o `/entrenador/clientes/[id]`. |
| **Requisitos previos** | Tener al menos un alumno vinculado y al menos una rutina creada. |

**Pasos:**

1. En la pestaña **Mis Clientes** de `/entrenador`, ubique al alumno y presione el botón **Asignar** (o entre al detalle del cliente y abra la asignación de rutina).
2. En la ventana **Asignar Rutina a Pupilo**, marque el botón de selección junto a la rutina deseada dentro de **Seleccionar Rutina Plantilla**.
3. Haga clic en **Asignar Rutina**.

> *[CAPTURA 16: Modal "Asignar Rutina a Pupilo" resaltando la lista de rutinas disponibles y el botón "Asignar Rutina".]*

**Resultado esperado:** Los hábitos incluidos en la rutina se crean automáticamente como hábitos activos en la cuenta del alumno para que pueda registrarlos desde su tablero.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `No tienes rutinas creadas aún. Crea una rutina primero.` | Todavía no ha creado ninguna plantilla en la biblioteca. | Cierre el modal, presione **Nueva Rutina** y cree una plantilla antes de asignar. |
| `Client [id] is not assigned to trainer [id]` | El cliente ya no está vinculado a usted. | Vincule nuevamente al alumno desde **Vincular Alumno** antes de asignar rutinas. |

### 5.4 Consultar el progreso del alumno y enviar recomendaciones

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Revisar la adherencia, racha y hábitos del día de un alumno y enviarle una recomendación personalizada. |
| **Dónde** | Web: `/entrenador` (botón **Recomendar** o enlace al detalle del cliente) y `/entrenador/clientes/[id]`. |
| **Requisitos previos** | Tener al alumno vinculado a su perfil de entrenador. |

**Pasos:**

1. En `/entrenador`, haga clic sobre el cliente para ver su vista detallada (`/entrenador/clientes/[id]`), donde podrá revisar su racha, adherencia global, mapa de calor de los últimos días y sus hábitos **Asignado** o **Personal** (`Completado` / `Pendiente`).
2. Para enviarle un mensaje o ajuste, presione **Recomendar** desde la tarjeta del cliente en `/entrenador` (o desde la vista de detalle del cliente).
3. En el modal **Enviar Recomendación**, seleccione el **Tipo de Intervención**: **Motivación**, **Ajuste de Meta** o **Feedback**.
4. Escriba su mensaje en el campo **Mensaje o Consejo de Bienestar**.
5. Haga clic en **Enviar Directo**.

> *[CAPTURA 17: Modal "Enviar Recomendación" en /entrenador resaltando "Tipo de Intervención", el campo de texto y el botón "Enviar Directo".]*

**Resultado esperado:** La recomendación se registra en el historial de seguimiento y el alumno la recibe como notificación en su cuenta.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| Botón **Enviar Directo** deshabilitado | No ha escrito texto en el campo **Mensaje o Consejo de Bienestar**. | Redacte un mensaje para habilitar el envío. |

---

## 6. Manual del Usuario final

### 6.1 Las tareas principales del usuario final

#### 6.1.1 Crear un hábito nuevo

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Configurar un hábito diario personalizado con categoría, frecuencia de días, meta numérica y recordatorios. |
| **Dónde** | Web: botón **Nuevo Hábito** de la barra lateral (abre el modal desde cualquier vista) o página `/habitos/crear`. |
| **Requisitos previos** | Tener sesión iniciada. |

**Pasos (Modal rápido desde el botón Nuevo Hábito):**

1. Haga clic en el botón **Nuevo Hábito** en la barra lateral izquierda (o en el botón central **+** en navegador móvil).
2. Escriba el nombre del hábito (entre 3 y 45 caracteres) y elija su categoría (`Ejercicio`, `Productividad`, `Nutrición`, `Sueño`, `Salud Mental` o `Hidratación`).
3. Configure los días de la semana en que aplicará, la meta diaria numérica y su unidad de medida (por defecto `1` y `veces`; puede elegir opciones como `km`, `horas`, `pasos`, `porciones`, `capítulos`, `repeticiones`, `series`).
4. *(Opcional)* Active el interruptor de **Recordatorios** y agregue una o más horas usando **Añadir otro recordatorio**.
5. Haga clic en **Crear Hábito**.

*(Alternativa en `/habitos/crear`: complete las secciones **01 Informacion basica**, **02 Identidad visual**, **03 Meta y frecuencia**, **04 Recordatorios** y pulse **Agregar habito**)*.

> *[CAPTURA 18: Modal "Crear Hábito" abierto desde la barra lateral resaltando el nombre, categorías, días, recordatorios y el botón "Crear Hábito".]*

**Resultado esperado:** El modal se cierra y el nuevo hábito aparece en su lista diaria de `/habitos` listo para registrarse hoy.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `El nombre del hábito debe tener al menos 3 caracteres.` / `El nombre no puede superar 45 caracteres` | El nombre ingresado es demasiado corto o excede el límite permitido. | Escriba un nombre claro de entre 3 y 45 caracteres. |
| `Debes seleccionar una categoría` | No hay una categoría válida seleccionada. | Seleccione una de las categorías mostradas en el formulario. |
| `La fecha de fin debe ser posterior a la fecha de inicio` | Se indicó una fecha final igual o anterior a la fecha de inicio. | Elija una fecha de finalización posterior a la de inicio o déjela vacía. |

#### 6.1.2 Registrar el cumplimiento diario, ver historial y editar o archivar un hábito

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Marcar sus hábitos completados del día para sumar puntos y mantener su racha, revisar días anteriores y modificar o eliminar hábitos existentes. |
| **Dónde** | Web: `/habitos`. |
| **Requisitos previos** | Tener al menos un hábito creado y activo para el día actual. |

**Pasos:**

1. Ingrese a **Hábitos** (`/habitos`).
2. Para registrar el cumplimiento de hoy, haga clic en el botón circular de verificación a la derecha de la tarjeta del hábito (**Marcar como completado**). Si se equivocó, púlselo nuevamente (**Marcar como pendiente**) para desmarcarlo.
3. Si desea avanzar por unidades en hábitos con meta mayor a 1, ver el historial de los últimos 7 días o modificar el hábito, haga clic sobre la tarjeta del hábito para abrir su ventana de detalle.
4. Dentro de la ventana de detalle puede editar sus datos, archivarlo o eliminarlo según las opciones disponibles en el modal.
5. Para consultar días pasados o futuros programados, seleccione otra fecha en el calendario semanal superior del tablero.

> *[CAPTURA 19: Tablero diario (/habitos) resaltando la lista de hábitos de hoy, el botón circular "Marcar como completado" y el widget de racha.]*

> *[CAPTURA 20: Ventana de detalle de hábito mostrando el "Historial Reciente", "Recordatorios" y controles de edición/archivo.]*

**Resultado esperado:** Al marcar un hábito como completado hoy, el círculo cambia a violeta, aumenta su porcentaje de progreso diario, se suman los puntos correspondientes y se actualiza su racha. *(Los días pasados son solo de lectura histórica: muestran la insignia **Completado** o **No completado**).*

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| El botón circular de un día anterior aparece bloqueado | Solo se puede marcar o desmarcar el cumplimiento del día actual. | Seleccione la fecha de hoy para registrar cumplimiento. |
| `Hábito [id] no encontrado` / `Acceso denegado` | El hábito fue eliminado o pertenece a otro usuario. | Recargue la vista `/habitos` para actualizar su lista actual. |

#### 6.1.3 Consultar progreso, métricas y tabla de líderes (ranking)

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Analizar su cumplimiento mensual, rachas, gráficas semanales, descargar un reporte imprimible y ver su posición frente a otros usuarios. |
| **Dónde** | Web: `/reportes` (**Progreso y Métricas**) y `/ranking` (**Tabla de líderes**). |
| **Requisitos previos** | Haber iniciado sesión. |

**Pasos:**

1. Haga clic en **Progreso y Métricas** (`/reportes`) en la barra lateral izquierda.
2. Revise sus 4 indicadores superiores (**Cumplimiento Global**, **Racha Actual**, racha máxima y puntos totales), el gráfico semanal y el mapa de consistencia de los últimos 30 días.
3. Para guardar o imprimir su informe, haga clic en el botón **Descargar reporte (PDF)** en la parte superior derecha (se abrirá el diálogo de impresión/guardar como PDF del navegador).
4. Para comparar su puntaje en la comunidad, navegue a `/ranking` y consulte el podio de los 3 primeros lugares y la tabla de posiciones de la **Tabla de líderes**.

> *[CAPTURA 21: Pantalla "Progreso y Métricas" (/reportes) resaltando los 4 KPIs superiores y el botón "Descargar reporte (PDF)".]*

> *[CAPTURA 22: Pantalla "Tabla de líderes" (/ranking) resaltando el podio superior y la lista de posiciones.]*

**Resultado esperado:** Visualiza sus métricas consolidadas y su posición en el ranking global según los puntos acumulados.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| Datos de ejemplo o progreso en `0%` siendo usuario nuevo | Aún no tiene suficientes registros históricos acumulados. | Complete sus hábitos diarios durante varios días para ver sus métricas reales actualizadas. |

#### 6.1.4 Participar en la comunidad (foros, retos, hábitos compartidos y especialistas)

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Interactuar en foros de apoyo, unirse o registrar avances en retos grupales, clonar o compartir hábitos y vincularse con un entrenador verificado. |
| **Dónde** | Web: `/comunidad` y `/comunidad/foros/[id]`. |
| **Requisitos previos** | Tener sesión iniciada. |

**Pasos:**

1. Haga clic en **Comunidad** (`/comunidad`) en la barra lateral.
2. **Foros:** Explore los temas existentes o cree uno nuevo (título mínimo 5 caracteres, descripción mínimo 10 caracteres, categoría e imagen opcional en PNG/JPG/WEBP hasta 5 MB). Entre a cualquier foro para leer, comentar o reaccionar (`Me gusta`, `Me motiva`, `Util`).
3. **Retos comunitarios:** En la columna derecha **Retos Comunitarios Activos** (o en la pestaña de retos haciendo clic en **Ver todos →**), únase a un reto disponible, realice su check-in diario o cree uno nuevo desde **Crear Reto Comunitario**.
4. **Especialistas y entrenadores:** En la tarjeta **Especialistas Verificados**, pulse **Ver perfil** para conocer al especialista o haga clic en **Vincular** para asignarlo como su entrenador (el botón cambiará a **Vinculado ✓**; también puede desvincularse luego desde `/comunidad` o `/ajustes`).
5. **Hábitos compartidos:** Explore hábitos publicados por otros miembros para clonarlos a su cuenta o publique uno de sus hábitos propios.

> *[CAPTURA 23: Pantalla de Comunidad (/comunidad) resaltando las pestañas de contenido, "Especialistas Verificados" (botón "Vincular") y "Retos Comunitarios Activos".]*

> *[CAPTURA 24: Modal de creación de foro o reto en /comunidad resaltando los campos obligatorios y el botón de envío.]*

**Resultado esperado:** Sus publicaciones, comentarios, inscripciones a retos, hábitos clonados y vinculaciones con entrenadores se reflejan en tiempo real en su cuenta.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `El título debe tener al menos 5 caracteres.` / `La descripción debe tener al menos 10 caracteres.` | Los textos ingresados al crear un foro o reto son muy cortos. | Complete un título de mínimo 5 caracteres y una descripción de mínimo 10 caracteres. |
| `Error al subir la imagen` | La imagen adjunta al foro/comentario supera 5 MB o no es PNG/JPG/WEBP. | Seleccione una imagen válida de máximo 5 MB. |

#### 6.1.5 Revisar notificaciones, amigos, logros y ajustes personales

| Campo | Detalle |
| :--- | :--- |
| **Objetivo** | Consultar avisos del sistema y del entrenador, revisar sus logros y amigos, y configurar preferencias visuales o de sonido. |
| **Dónde** | Web: campana de notificaciones / `/notificaciones`, `/perfil` y `/ajustes`. |
| **Requisitos previos** | Tener sesión iniciada. |

**Pasos:**

1. **Notificaciones:** Haga clic en el ícono de **campana** en la barra lateral (o ingrese a `/notificaciones`) para ver sus últimas alertas de hábitos, comunidad, entrenador o sistema, y márquelas como leídas individualmente o todas a la vez.
2. **Perfil, logros y amigos:** Ingrese a `/perfil` para visualizar su racha global, días activos, logros desbloqueados y lista de amigos, o agregar un nuevo amigo desde la tarjeta de amigos.
3. **Ajustes:** Ingrese a **Ajustes** (`/ajustes`) en la barra lateral para elegir modo claro/oscuro/sistema, seleccionar el sonido de bienestar (`campanas`, `naturaleza` o `silencio`), revisar sus entrenadores vinculados y rutinas asignadas, o acceder a **Ayuda y Soporte** (`/ajustes/soporte`).

> *[CAPTURA 25: Pantalla de Perfil (/perfil) mostrando logros desbloqueados y sección de amigos.]*

> *[CAPTURA 26: Pantalla de Ajustes (/ajustes) resaltando opciones de apariencia, sonido de bienestar y entrenadores vinculados.]*

**Resultado esperado:** Sus notificaciones quedan marcadas como leídas y sus preferencias de tema y sonido se guardan en el navegador.

**Errores frecuentes:**

| Mensaje | Qué significa | Qué hacer |
| :--- | :--- | :--- |
| `No se pudo desvincular del entrenador.` | Error temporal de comunicación al intentar desvincularse desde `/ajustes`. | Intente nuevamente en unos segundos o verifique su conexión a Internet. |

### 6.2 Particularidades de la aplicación móvil

La documentación específica de la aplicación móvil en Flutter (`HabitAppFrontend`) se incorporará en la versión 0.2 de este manual. Quedan por documentar:

* **Gestos y controles táctiles en móvil:** deslizado horizontal en carruseles de retos y hábitos comunitarios, *pull-to-refresh* en Dashboard, Progreso y Comunidad, y desbloqueo biométrico opcional mediante huella/FaceID (`local_auth`).
* **Notificaciones push y locales en móvil:** alertas programadas por hábito con `flutter_local_notifications` y notificaciones push en tiempo real con Firebase Cloud Messaging (`firebase_messaging`), configurables desde **Ajustes**.
* **Almacenamiento seguro local:** persistencia cifrada de tokens JWT con `flutter_secure_storage` y preferencias locales de tema/onboarding con `shared_preferences`.

*(Nota verificada en la versión web: al acceder desde el navegador de un teléfono, la versión web adapta la interfaz mostrando una cabecera superior compacta y una barra inferior fija con accesos rápidos a **Hábitos**, **Comunidad**, el botón central **+**, **Progreso** y **Ajustes**).*

---

## 7. Preguntas frecuentes

| Pregunta | Respuesta |
| :--- | :--- |
| **¿Por qué no puedo ingresar si me registré con una contraseña de 6 caracteres y al iniciar sesión me pide 8?** | En la pantalla de registro web se permite mínimo 6 caracteres, pero el inicio de sesión exige mínimo 8 caracteres; use una contraseña de al menos 8 caracteres al crear o actualizar su clave para evitar bloqueos al iniciar sesión. |
| **¿Cómo funcionan las rachas?** | Las rachas se mantienen completando sus hábitos antes de la medianoche según su zona horaria. |
| **¿Qué formatos y tamaño máximo acepta la foto de perfil o imágenes en foros?** | Formatos `.png`, `.jpeg`, `.jpg` y `.webp` con un tamaño máximo de 5 MB. |
| **¿Puedo marcar como completado un hábito de ayer desde el calendario?** | No. Los días anteriores al día actual se muestran en modo histórico de solo lectura (**Completado** o **No completado**). |
| **¿Por qué me aparece "Acceso Restringido (Error 403)" al entrar a /admin o /entrenador?** | Esas áreas están restringidas por rol (`Administrador` para `/admin`; `Entrenador` o `Administrador` para `/entrenador`). Su usuario actual no tiene ese permiso asignado. |
| **¿Qué hago si mi cuenta aparece como "Suspendida"?** | Una cuenta con estado `Suspendido` no puede iniciar sesión ni renovar su sesión. Debe contactar a un administrador para que la reactive en `/admin/usuarios`. |
| **¿Puedo iniciar sesión con Google desde la web y la app móvil?** | Sí. HabitApp cuenta con inicio de sesión y registro con **Google** tanto en `/login` y `/register` (Web) como en la app móvil, además de vinculación de cuenta desde **Ajustes → Cuentas Vinculadas**. Si es su primera vez con Google, el sistema le pedirá completar su género y fecha de nacimiento en `/completar-perfil`. |
| **¿Cómo vinculo o desvinculo a un entrenador?** | Puede vincularse desde **Comunidad** (`/comunidad`, sección **Especialistas Verificados**, botón **Vincular**) y desvincularse allí mismo o desde **Ajustes** (`/ajustes`). |
| **¿Cómo descargo un reporte de mi progreso?** | Ingrese a **Progreso y Métricas** (`/reportes`) y haga clic en **Descargar reporte (PDF)** para generar el documento desde el diálogo de impresión de su navegador. |

---

## 8. Soporte

*(Nota: en la vista web `/ajustes/soporte` existen textos de interfaz de referencia para correo y chat en vivo (`soporte@habitapp.com`), pero los canales y horarios oficiales de atención deben ser confirmados por el equipo del proyecto).*

| Canal de soporte | Horario | Información a reportar |
| :--- | :--- | :--- |
| Correo de soporte: `habitapp296@gmail.com` · Sección **Ajustes → Soporte** en la plataforma | Lunes a viernes, 8:00 a. m. – 6:00 p. m. (hora Colombia, UTC-5) | Correo de su cuenta (nunca su contraseña), rol de usuario, fecha y hora exacta del incidente, pantalla/ruta donde ocurrió y captura de pantalla del mensaje de error. |

---

## 9. Glosario

| Término | Significado |
| :--- | :--- |
| **Hábito** | Actividad periódica que usted configura (por ejemplo, beber agua o leer) con días específicos y una meta diaria para mejorar su bienestar. |
| **Racha** | Cantidad de días consecutivos en los que ha cumplido con su hábito según la programación configurada. |
| **Meta diaria** | Número de veces o unidades que debe completar en un mismo día para dar por cumplido un hábito (ej. `1 vez` o `8 vasos`). |
| **Puntos** | Recompensa numérica que suma al completar hábitos o retos y que determina su posición en la **Tabla de líderes** (ranking). |
| **Logro** | Insignia o reconocimiento automático que obtiene al alcanzar hitos de constancia (por ejemplo, rachas de 7 o 30 días, hábitos completados o participación en comunidad). |
| **Reto comunitario** | Desafío grupal con fecha de inicio/fin y puntos de recompensa al que varios usuarios pueden unirse y registrar avances diarios. |
| **Foro** | Espacio de conversación por categorías donde los miembros comparten experiencias, dudas, comentarios e imágenes. |
| **Rutina** | Conjunto de hábitos diseñados como plantilla por un **Entrenador** para asignarlos a sus alumnos y hacer seguimiento de su progreso. |
| **Entrenador** | Usuario especializado que vincula alumnos, diseña y asigna rutinas, revisa métricas de cumplimiento y envía recomendaciones. |
| **Cuenta suspendida** | Estado de bloqueo administrativo que impide iniciar sesión hasta que un **Administrador** reactive la cuenta. |
