const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const DatabaseService = require('../services/DatabaseService');

const db = new DatabaseService();
db.initialize();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml', 'image/gif', 'image/webp'];
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only images are allowed.'));
        }
    }
});

router.post('/', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No file uploaded' });
        }

        const asset = {
            id: uuidv4(),
            filename: req.file.filename,
            original_name: req.file.originalname,
            mime_type: req.file.mimetype,
            size: req.file.size,
            path: `/uploads/${req.file.filename}`,
            category: req.body.category || 'general',
            tags: req.body.tags || ''
        };

        await db.createAsset(asset);

        res.json({
            success: true,
            data: {
                id: asset.id,
                filename: asset.filename,
                original_name: asset.original_name,
                url: asset.path,
                size: asset.size
            }
        });
    } catch (error) {
        console.error('POST /api/uploads error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const assets = await db.getAllAssets();
        res.json({ success: true, data: assets });
    } catch (error) {
        console.error('GET /api/uploads error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.deleteAsset(req.params.id);
        res.json({ success: true, message: 'Asset deleted' });
    } catch (error) {
        console.error('DELETE /api/uploads/:id error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
