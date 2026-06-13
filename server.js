const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

const DatabaseService = require('./services/DatabaseService');
const SocketManager = require('./sockets/SocketManager');
const presetRoutes = require('./routes/presets');
const settingsRoutes = require('./routes/settings');
const uploadRoutes = require('./routes/uploads');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    },
    transports: ['websocket', 'polling']
});

const PORT = process.env.PORT || 3000;

async function startServer() {
    // Initialize database
    const db = new DatabaseService();
    await db.initialize();

    // Security middleware
    app.use(helmet({
        contentSecurityPolicy: false,
        crossOriginEmbedderPolicy: false
    }));
    app.use(cors());
    app.use(compression());

    // Rate limiting
    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100
    });
    app.use('/api/', limiter);

    // Body parsing
    app.use(express.json({ limit: '50mb' }));
    app.use(express.urlencoded({ extended: true, limit: '50mb' }));

    // Static files
    app.use('/assets', express.static(path.join(__dirname, 'public/assets')));
    app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
    app.use('/storage', express.static(path.join(__dirname, 'storage')));

    // Routes
    app.use('/api/presets', presetRoutes);
    app.use('/api/settings', settingsRoutes);
    app.use('/api/uploads', uploadRoutes);

    // Control Panel Route
    app.get('/control', (req, res) => {
        res.sendFile(path.join(__dirname, 'public/control', 'index.html'));
    });

    // Editor Route
    app.get('/editor', (req, res) => {
        res.sendFile(path.join(__dirname, 'public/editor', 'index.html'));
    });

    // Output Route (OBS Browser Source)
    app.get('/output', (req, res) => {
        res.sendFile(path.join(__dirname, 'public/output', 'index.html'));
    });

    // Health check
    app.get('/health', (req, res) => {
        res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    // Socket.IO Manager
    const socketManager = new SocketManager(io, db);
    socketManager.initialize();

    // Error handling
    app.use(errorHandler);

    server.listen(PORT, () => {
        console.log(`╔════════════════════════════════════════════════════════════╗`);
        console.log(`║     Professional Lower Third Management System v1.0.0      ║`);
        console.log(`╠════════════════════════════════════════════════════════════╣`);
        console.log(`║  Control Panel: http://localhost:${PORT}/control              ║`);
        console.log(`║  Visual Editor: http://localhost:${PORT}/editor              ║`);
        console.log(`║  OBS Output:   http://localhost:${PORT}/output              ║`);
        console.log(`╚════════════════════════════════════════════════════════════╝`);
    });

    return { app, server, io, db };
}

startServer().catch(err => {
    console.error('Failed to start server:', err);
    process.exit(1);
});
