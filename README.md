# Professional Lower Third Management System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)](https://nodejs.org/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.7-black)](https://socket.io/)
[![SQLite](https://img.shields.io/badge/SQLite-3-blue)](https://sqlite.org/)

A professional broadcast graphics management system designed for **OBS Studio** and live streaming workflows. Create, manage, and control lower third graphics, overlays, and animated titles in real-time.

[🇺🇸 English](README.md) | [🇪🇸 Español](README.es.md)

---

## 🎬 Features

### Visual Editor
- **Drag-and-drop canvas** with Konva.js — design graphics intuitively
- **Shape tools**: Rectangles, circles, lines, text, and image placeholders
- **Live widgets**: Real-time clock and date display
- **Animation system**: 7 entrance + 7 exit animations with configurable duration, delay, and easing
- **Layer management**: Reorder, lock, hide, and delete layers
- **Live preview**: See changes in OBS instantly while editing
- **Import/Export**: Save presets as JSON files for backup or sharing

### Control Panel
- **Dashboard view**: See all saved presets with thumbnails and status
- **One-click show/hide**: Control graphics directly from the browser
- **Real-time status**: Connection status, active graphics count, last modified
- **Search & filter**: Find presets quickly by name or tags
- **Duplicate & delete**: Manage your preset library efficiently

### OBS Integration
- **Browser Source compatible**: Add `http://localhost:3000/output` as a Browser Source in OBS
- **Transparent background**: Seamlessly overlays on your video feed
- **Hardware-accelerated animations**: Smooth GSAP-powered transitions
- **Auto-updating widgets**: Clock and date update in real-time
- **1920×1080 optimized**: Full HD output resolution

### Multi-language Support
- 🇺🇸 **English** — Full UI and documentation
- 🇪🇸 **Español** — Interfaz completa y documentación

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ and npm
- [OBS Studio](https://obsproject.com/) (for streaming output)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/professional-lower-third-system.git
cd professional-lower-third-system

# Install dependencies
npm install

# Start the server
npm start
```

The server will start on `http://localhost:3000`.

### Access Points

| Interface | URL | Purpose |
|-----------|-----|---------|
| **Control Panel** | `http://localhost:3000/control` | Manage and show/hide graphics |
| **Visual Editor** | `http://localhost:3000/editor` | Create and edit presets |
| **OBS Output** | `http://localhost:3000/output` | Browser Source for OBS |

### OBS Setup

1. Open OBS Studio
2. Add a **Browser Source** to your scene
3. Set URL to: `http://localhost:3000/output`
4. Set width: `1920`, height: `1080`
5. Check **Shutdown source when not visible** and **Refresh browser when scene becomes active**

---

## 📖 Usage Guide

### Creating Your First Lower Third

1. Open the **Editor** (`/editor`)
2. Select the **Text** tool and click on the canvas
3. Double-click the text to edit content
4. Add a **Rectangle** behind the text for background
5. Configure **Animation** properties (e.g., "Slide Left" entrance)
6. Click **Save** — your preset is stored in the database

### Showing Graphics in OBS

1. Open the **Control Panel** (`/control`)
2. Find your saved preset in the grid
3. Click **Show** — the graphic appears in OBS instantly
4. Click **Hide** to remove it with exit animation

### Live Editing

1. Enable **Live Preview** in the editor
2. Make changes to position, color, or text
3. See updates in OBS in real-time
4. Save when satisfied

---

## 🏗️ Architecture

```
professional-lower-third-system/
├── server.js                 # Express + Socket.IO server
├── package.json              # Dependencies
├── database/                 # SQLite database
│   └── graphics.db
├── services/
│   └── DatabaseService.js    # Database operations
├── sockets/
│   └── SocketManager.js      # Real-time communication
├── routes/
│   ├── presets.js            # CRUD API for presets
│   ├── settings.js           # System settings
│   └── uploads.js            # Image asset uploads
├── public/
│   ├── control/index.html    # Dashboard UI
│   ├── editor/index.html     # Visual Editor
│   ├── output/index.html     # OBS Browser Source
│   └── assets/
│       └── i18n.js           # Language translations
└── uploads/                  # Uploaded image assets
```

### Technology Stack
- **Backend**: Node.js, Express, Socket.IO, SQLite3
- **Frontend**: Vanilla JS, Tailwind CSS, Konva.js (canvas), GSAP (animations)
- **Database**: SQLite with async/await wrapper
- **Real-time**: WebSocket bidirectional communication

---

## 🛠️ Development

```bash
# Run in development mode (with auto-restart)
npm run dev

# Initialize database manually
npm run init-db
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/presets` | List all presets |
| GET | `/api/presets/:id` | Get single preset |
| POST | `/api/presets` | Create preset |
| PUT | `/api/presets/:id` | Update preset |
| DELETE | `/api/presets/:id` | Delete preset |
| POST | `/api/presets/:id/duplicate` | Duplicate preset |
| GET | `/api/presets/:id/export` | Export as JSON |
| GET | `/api/settings` | Get system settings |
| PUT | `/api/settings/:key` | Update setting |
| POST | `/api/uploads` | Upload image asset |

---

## 🗺️ Roadmap

- [ ] **Scoreboard module** — Sports graphics with live data
- [ ] **News ticker** — Scrolling text banners
- [ ] **Sponsor banners** — Ad rotation system
- [ ] **Stream Deck integration** — Physical button control
- [ ] **NDI output** — Direct video output
- [ ] **Cloud sync** — Backup presets to cloud storage
- [ ] **More languages** — French, German, Portuguese

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## ☕ Support This Project

If this tool has helped your stream, broadcast, or production workflow, consider supporting its development:

### 💰 Donations

Your support helps maintain the project, add new features, and keep it free for everyone.

| Platform | Link |
|----------|------|
| **Ko-fi** | [ko-fi.com/regionvisual](https://ko-fi.com/regionvisual) |
| **GitHub Sponsors** | [github.com/sponsors/UgaTEC](https://github.com/sponsors/UgaTEC) |

### 🌟 Other Ways to Support

- **Star** this repository on GitHub
- **Share** it with other streamers and broadcasters
- **Report bugs** or suggest features via Issues
- **Contribute** code or translations

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Konva.js](https://konvajs.org/) — HTML5 Canvas library
- [GSAP](https://greensock.com/gsap/) — Professional animation library
- [Socket.IO](https://socket.io/) — Real-time bidirectional communication
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [OBS Studio](https://obsproject.com/) — Open source streaming software

---

**Made with ❤️ for the streaming community**

*If you use this in your broadcast, let me know! I'd love to see it in action.*
