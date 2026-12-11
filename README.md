# SIGS - Sistema Integrador de Gestión de Servicios (Front-End)

**Evidencia:** GA6-220501096-AA4-EV03  
**Programa:** Tecnología en Análisis y Desarrollo de Software (ADSO) - SENA  
**Ficha:** 3235898  
**Aprendiz:** Juan Aparicio Durango  
**Fecha:** 10 de diciembre de 2026

---

## Descripción

Diseño front-end funcional del Sistema Integrador de Gestión de Servicios (SIGS) para la administración de órdenes de servicio técnico, autenticación de usuarios y seguimiento de estados.

Cumple con los criterios de evaluación:
- Crea el diseño front-end según requerimientos del proyecto.
- Aplica los componentes seleccionados en la Evidencia GA6-220501096-AA3-EV02 (Navbar, Cards, Modal, Table, Form, Badge, Toast).
- Diseño usable (etiquetas visibles, validaciones, targets táctiles ≥ 44px, contraste legible).
- Aplica la guía de estilo (paleta #0056B3, #003d82, #28A745, #F8F9FA, #212529 y tipografías Roboto / Open Sans).

---

## Estructura del Proyecto

```
sigs-frontend-ga6/
├── index.html              # Portal / Landing + solicitud rápida de servicio (RF-01)
├── login.html              # Autenticación de usuarios (RF-02)
├── dashboard.html          # Panel de gestión de órdenes (RF-03)
├── README.md
└── src/
    ├── styles/
    │   └── styles.css      # Variables CSS, guía de estilo y reglas responsivas
    └── js/
        └── app.js          # Interacción DOM, validaciones, filtros, toasts y gestión de órdenes
```

---

## Tecnologías

- HTML5 semántico
- CSS3 (variables personalizadas + media queries)
- Bootstrap 5.3.3
- Bootstrap Icons
- JavaScript ES6 (vanilla)
- Google Fonts (Roboto + Open Sans)

---

## Cómo ejecutar

1. Clona o descarga este repositorio.
2. Abre `index.html` directamente en el navegador **o** usa un servidor local (Live Server en VS Code, `npx serve`, etc.).
3. Credenciales de demostración en `login.html`:
   - Usuario: `admin@sigs.com.co`
   - Contraseña: `Admin123*`

---

## Funcionalidades implementadas

| Vista | Funcionalidad |
|-------|---------------|
| index.html | Catálogo de módulos, formulario de solicitud rápida con validación y toast de confirmación |
| login.html | Formulario de autenticación, toggle mostrar/ocultar contraseña, validación y redirección |
| dashboard.html | KPIs dinámicos, tabla filtrable y buscable, modal de nueva orden, cambio de estado, modal de detalle, toasts |

---

## Despliegue en GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio público (recomendado: raíz del repositorio o carpeta `/docs`).
2. Ve a **Settings → Pages**.
3. Selecciona la rama `main` y la carpeta correspondiente.
4. Guarda y espera unos minutos. El sitio quedará disponible en `https://<usuario>.github.io/<repositorio>/`.

---

## Criterios de evaluación cumplidos

| No. | Indicador | Estado |
|-----|-----------|--------|
| 1 | Crea el diseño front-end según requerimientos del proyecto | Cumple |
| 2 | Aplica los componentes seleccionados en GA6-220501096-AA3-EV02 | Cumple |
| 3 | El diseño front-end es usable | Cumple |
| 4 | Aplica el diseño de interfaz realizado anteriormente | Cumple |

---

Desarrollado como evidencia de producto para el SENA – Programa ADSO.
