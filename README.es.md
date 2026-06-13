# Sistema Profesional de Gestión de Lower Thirds

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)](https://nodejs.org/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.7-black)](https://socket.io/)
[![SQLite](https://img.shields.io/badge/SQLite-3-blue)](https://sqlite.org/)

Un sistema profesional de gestión de gráficos de broadcast diseñado para **OBS Studio** y flujos de trabajo de streaming en vivo. Crea, gestiona y controla gráficos lower third, overlays y títulos animados en tiempo real.

[🇺🇸 English](README.md) | [🇪🇸 Español](README.es.md)

---

## 🎬 Características

### Editor Visual
- **Canvas drag-and-drop** con Konva.js — diseña gráficos de forma intuitiva
- **Herramientas de forma**: Rectángulos, círculos, líneas, texto y placeholders de imagen
- **Widgets en vivo**: Reloj y fecha en tiempo real
- **Sistema de animación**: 7 animaciones de entrada + 7 de salida con duración, retraso y suavizado configurables
- **Gestión de capas**: Reordenar, bloquear, ocultar y eliminar capas
- **Vista previa en vivo**: Ve los cambios en OBS instantáneamente mientras editas
- **Importar/Exportar**: Guarda presets como archivos JSON para respaldo o compartir

### Panel de Control
- **Vista de dashboard**: Ve todos los presets guardados con miniaturas y estado
- **Mostrar/ocultar con un clic**: Controla gráficos directamente desde el navegador
- **Estado en tiempo real**: Estado de conexión, gráficos activos, última modificación
- **Búsqueda y filtro**: Encuentra presets rápidamente por nombre o etiquetas
- **Duplicar y eliminar**: Gestiona tu biblioteca de presets eficientemente

### Integración con OBS
- **Compatible con Browser Source**: Añade `http://localhost:3000/output` como Browser Source en OBS
- **Fondo transparente**: Se superpone perfectamente sobre tu feed de video
- **Animaciones aceleradas por hardware**: Transiciones suaves con GSAP
- **Widgets auto-actualizables**: Reloj y fecha se actualizan en tiempo real
- **Optimizado para 1920×1080**: Resolución Full HD

### Soporte Multi-idioma
- 🇺🇸 **English** — UI completa y documentación
- 🇪🇸 **Español** — Interfaz completa y documentación

---

## 🚀 Inicio Rápido

### Requisitos Previos
- [Node.js](https://nodejs.org/) 18+ y npm
- [OBS Studio](https://obsproject.com/) (para salida de streaming)

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tuusuario/professional-lower-third-system.git
cd professional-lower-third-system

# Instalar dependencias
npm install

# Iniciar el servidor
npm start
```

El servidor se iniciará en `http://localhost:3000`.

### Puntos de Acceso

| Interfaz | URL | Propósito |
|----------|-----|-----------|
| **Panel de Control** | `http://localhost:3000/control` | Gestionar y mostrar/ocultar gráficos |
| **Editor Visual** | `http://localhost:3000/editor` | Crear y editar presets |
| **Salida OBS** | `http://localhost:3000/output` | Browser Source para OBS |

### Configuración de OBS

1. Abre OBS Studio
2. Añade un **Browser Source** a tu escena
3. Establece la URL: `http://localhost:3000/output`
4. Establece ancho: `1920`, alto: `1080`
5. Marca **Shutdown source when not visible** y **Refresh browser when scene becomes active**

---

## 📖 Guía de Uso

### Creando Tu Primer Lower Third

1. Abre el **Editor** (`/editor`)
2. Selecciona la herramienta **Texto** y haz clic en el canvas
3. Haz doble clic en el texto para editar el contenido
4. Añade un **Rectángulo** detrás del texto como fondo
5. Configura las propiedades de **Animación** (ej. "Deslizar izquierda" entrada)
6. Haz clic en **Guardar** — tu preset se almacena en la base de datos

### Mostrando Gráficos en OBS

1. Abre el **Panel de Control** (`/control`)
2. Encuentra tu preset guardado en la cuadrícula
3. Haz clic en **Mostrar** — el gráfico aparece en OBS instantáneamente
4. Haz clic en **Ocultar** para eliminarlo con animación de salida

### Edición en Vivo

1. Activa **Vista Previa en Vivo** en el editor
2. Realiza cambios en posición, color o texto
3. Ve las actualizaciones en OBS en tiempo real
4. Guarda cuando estés satisfecho

---

## 🏗️ Arquitectura

```
professional-lower-third-system/
├── server.js                 # Servidor Express + Socket.IO
├── package.json              # Dependencias
├── database/                 # Base de datos SQLite
│   └── graphics.db
├── services/
│   └── DatabaseService.js    # Operaciones de base de datos
├── sockets/
│   └── SocketManager.js      # Comunicación en tiempo real
├── routes/
│   ├── presets.js            # API CRUD para presets
│   ├── settings.js           # Configuración del sistema
│   └── uploads.js            # Subida de assets de imagen
├── public/
│   ├── control/index.html    # UI del Dashboard
│   ├── editor/index.html     # Editor Visual
│   ├── output/index.html     # Browser Source para OBS
│   └── assets/
│       └── i18n.js           # Traducciones de idioma
└── uploads/                  # Assets de imagen subidos
```

### Stack Tecnológico
- **Backend**: Node.js, Express, Socket.IO, SQLite3
- **Frontend**: Vanilla JS, Tailwind CSS, Konva.js (canvas), GSAP (animaciones)
- **Base de datos**: SQLite con wrapper async/await
- **Tiempo real**: Comunicación bidireccional WebSocket

---

## 🛠️ Desarrollo

```bash
# Ejecutar en modo desarrollo (con auto-reinicio)
npm run dev

# Inicializar base de datos manualmente
npm run init-db
```

### Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/presets` | Listar todos los presets |
| GET | `/api/presets/:id` | Obtener un preset |
| POST | `/api/presets` | Crear preset |
| PUT | `/api/presets/:id` | Actualizar preset |
| DELETE | `/api/presets/:id` | Eliminar preset |
| POST | `/api/presets/:id/duplicate` | Duplicar preset |
| GET | `/api/presets/:id/export` | Exportar como JSON |
| GET | `/api/settings` | Obtener configuración |
| PUT | `/api/settings/:key` | Actualizar configuración |
| POST | `/api/uploads` | Subir asset de imagen |

---

## 🗺️ Hoja de Ruta

- [ ] **Módulo de marcador** — Gráficos deportivos con datos en vivo
- [ ] **Ticker de noticias** — Banners de texto desplazante
- [ ] **Banners de patrocinador** — Sistema de rotación de anuncios
- [ ] **Integración con Stream Deck** — Control con botones físicos
- [ ] **Salida NDI** — Salida de video directa
- [ ] **Sincronización en la nube** — Respaldar presets en almacenamiento cloud
- [ ] **Más idiomas** — Francés, Alemán, Portugués

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor, siéntete libre de enviar un Pull Request.

1. Haz fork del repositorio
2. Crea tu rama de características (`git checkout -b feature/CaracteristicaIncreible`)
3. Confirma tus cambios (`git commit -m 'Añadir alguna CaracteristicaIncreible'`)
4. Empuja a la rama (`git push origin feature/CaracteristicaIncreible`)
5. Abre un Pull Request

---

## ☕ Apoya Este Proyecto

Si esta herramienta ha ayudado tu stream, broadcast o flujo de producción, considera apoyar su desarrollo:

### 💰 Donaciones

Tu apoyo ayuda a mantener el proyecto, añadir nuevas características y mantenerlo gratis para todos.

| Plataforma | Enlace |
|------------|--------|
| **Ko-fi** | [ko-fi.com/regionvisual](https://ko-fi.com/regionvisual) |
| **GitHub Sponsors** | [github.com/sponsors/UgaTEC](https://github.com/sponsors/UgaTEC) |

### 🌟 Otras Formas de Apoyar

- **Dale una estrella** a este repositorio en GitHub
- **Compártelo** con otros streamers y broadcasters
- **Reporta errores** o sugiere características vía Issues
- **Contribuye** código o traducciones

---

## 📄 Licencia

Este proyecto está licenciado bajo la **Licencia MIT** — ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 🙏 Agradecimientos

- [Konva.js](https://konvajs.org/) — Librería HTML5 Canvas
- [GSAP](https://greensock.com/gsap/) — Librería de animación profesional
- [Socket.IO](https://socket.io/) — Comunicación bidireccional en tiempo real
- [Tailwind CSS](https://tailwindcss.com/) — Framework CSS utility-first
- [OBS Studio](https://obsproject.com/) — Software de streaming open source

---

**Hecho con ❤️ para la comunidad de streaming**

*Si usas esto en tu broadcast, ¡házmelo saber! Me encantaría verlo en acción.*
