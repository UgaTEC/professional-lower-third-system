const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const { promisify } = require('util');

class DatabaseService {
    constructor() {
        this.dbPath = path.join(__dirname, '../database', 'graphics.db');
        this.db = null;
    }

    async initialize() {
        const dbDir = path.dirname(this.dbPath);
        if (!fs.existsSync(dbDir)) {
            fs.mkdirSync(dbDir, { recursive: true });
        }

        return new Promise((resolve, reject) => {
            this.db = new sqlite3.Database(this.dbPath, (err) => {
                if (err) {
                    console.error('Database connection failed:', err);
                    reject(err);
                    return;
                }
                console.log('Connected to SQLite database');
                this.createTables().then(resolve).catch(reject);
            });
        });
    }

    async createTables() {
        const runAsync = (sql) => {
            return new Promise((resolve, reject) => {
                this.db.run(sql, (err) => {
                    if (err) reject(err);
                    else resolve();
                });
            });
        };

        try {
            await runAsync(`
                CREATE TABLE IF NOT EXISTS presets (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    thumbnail TEXT,
                    layout_json TEXT NOT NULL,
                    category TEXT DEFAULT 'lower_third',
                    tags TEXT,
                    is_active INTEGER DEFAULT 0,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);

            await runAsync(`
                CREATE TABLE IF NOT EXISTS settings (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    key TEXT UNIQUE NOT NULL,
                    value TEXT,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);

            await runAsync(`
                CREATE TABLE IF NOT EXISTS assets (
                    id TEXT PRIMARY KEY,
                    filename TEXT NOT NULL,
                    original_name TEXT,
                    mime_type TEXT,
                    size INTEGER,
                    path TEXT NOT NULL,
                    category TEXT DEFAULT 'general',
                    tags TEXT,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);

            await runAsync(`
                CREATE TABLE IF NOT EXISTS scenes (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    preset_ids TEXT,
                    transition_type TEXT DEFAULT 'cut',
                    transition_duration INTEGER DEFAULT 500,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);

            // Insert default settings
            await runAsync(`
                INSERT OR IGNORE INTO settings (key, value) VALUES 
                ('output_resolution', '{"width": 1920, "height": 1080}'),
                ('default_transition', 'fade'),
                ('default_duration', '1000'),
                ('auto_preview', 'false'),
                ('theme', 'dark')
            `);

            console.log('Database tables initialized successfully');
        } catch (error) {
            console.error('Error creating tables:', error);
            throw error;
        }
    }

    // Preset Operations
    async createPreset(preset) {
        return new Promise((resolve, reject) => {
            const { id, name, thumbnail, layout_json, category, tags } = preset;
            this.db.run(
                `INSERT INTO presets (id, name, thumbnail, layout_json, category, tags) 
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [id, name, thumbnail, layout_json, category || 'lower_third', tags || ''],
                function(err) {
                    if (err) reject(err);
                    else resolve({ id, name });
                }
            );
        });
    }

    async getPreset(id) {
        return new Promise((resolve, reject) => {
            this.db.get(
                `SELECT * FROM presets WHERE id = ?`,
                [id],
                (err, row) => {
                    if (err) reject(err);
                    else resolve(row);
                }
            );
        });
    }

    async getAllPresets(category = null) {
        return new Promise((resolve, reject) => {
            let query = `SELECT * FROM presets ORDER BY updated_at DESC`;
            let params = [];

            if (category) {
                query = `SELECT * FROM presets WHERE category = ? ORDER BY updated_at DESC`;
                params = [category];
            }

            this.db.all(query, params, (err, rows) => {
                if (err) reject(err);
                else resolve(rows || []);
            });
        });
    }

    async updatePreset(id, updates) {
        return new Promise((resolve, reject) => {
            const fields = [];
            const values = [];

            Object.keys(updates).forEach(key => {
                if (key !== 'id') {
                    fields.push(`${key} = ?`);
                    values.push(updates[key]);
                }
            });

            fields.push('updated_at = CURRENT_TIMESTAMP');
            values.push(id);

            this.db.run(
                `UPDATE presets SET ${fields.join(', ')} WHERE id = ?`,
                values,
                function(err) {
                    if (err) reject(err);
                    else resolve({ changes: this.changes });
                }
            );
        });
    }

    async deletePreset(id) {
        return new Promise((resolve, reject) => {
            this.db.run(
                `DELETE FROM presets WHERE id = ?`,
                [id],
                function(err) {
                    if (err) reject(err);
                    else resolve({ changes: this.changes });
                }
            );
        });
    }

    // Settings Operations
    async getSetting(key) {
        return new Promise((resolve, reject) => {
            this.db.get(
                `SELECT value FROM settings WHERE key = ?`,
                [key],
                (err, row) => {
                    if (err) reject(err);
                    else resolve(row ? row.value : null);
                }
            );
        });
    }

    async setSetting(key, value) {
        return new Promise((resolve, reject) => {
            this.db.run(
                `INSERT INTO settings (key, value) VALUES (?, ?) 
                 ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP`,
                [key, value],
                function(err) {
                    if (err) reject(err);
                    else resolve({ key, value });
                }
            );
        });
    }

    // Asset Operations
    async createAsset(asset) {
        return new Promise((resolve, reject) => {
            const { id, filename, original_name, mime_type, size, path, category, tags } = asset;
            this.db.run(
                `INSERT INTO assets (id, filename, original_name, mime_type, size, path, category, tags) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [id, filename, original_name, mime_type, size, path, category || 'general', tags || ''],
                function(err) {
                    if (err) reject(err);
                    else resolve({ id, filename });
                }
            );
        });
    }

    async getAllAssets() {
        return new Promise((resolve, reject) => {
            this.db.all(
                `SELECT * FROM assets ORDER BY created_at DESC`,
                [],
                (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows || []);
                }
            );
        });
    }

    async deleteAsset(id) {
        return new Promise((resolve, reject) => {
            this.db.run(
                `DELETE FROM assets WHERE id = ?`,
                [id],
                function(err) {
                    if (err) reject(err);
                    else resolve({ changes: this.changes });
                }
            );
        });
    }

    close() {
        if (this.db) {
            this.db.close((err) => {
                if (err) console.error('Error closing database:', err);
                else console.log('Database connection closed');
            });
        }
    }
}


// Singleton instance
let instance = null;

function getDatabaseService() {
    if (!instance) {
        instance = new DatabaseService();
    }
    return instance;
}

module.exports = DatabaseService;
module.exports.getInstance = getDatabaseService;

