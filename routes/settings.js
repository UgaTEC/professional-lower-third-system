const express = require('express');
const router = express.Router();
const DatabaseService = require('../services/DatabaseService');

const db = new DatabaseService();
db.initialize();

router.get('/', async (req, res) => {
    try {
        const outputResolution = await db.getSetting('output_resolution');
        const defaultTransition = await db.getSetting('default_transition');
        const defaultDuration = await db.getSetting('default_duration');
        const autoPreview = await db.getSetting('auto_preview');
        const theme = await db.getSetting('theme');

        res.json({
            success: true,
            data: {
                output_resolution: JSON.parse(output_resolution || '{"width": 1920, "height": 1080}'),
                default_transition: defaultTransition || 'fade',
                default_duration: parseInt(defaultDuration) || 1000,
                auto_preview: autoPreview === 'true',
                theme: theme || 'dark'
            }
        });
    } catch (error) {
        console.error('GET /api/settings error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

router.put('/:key', async (req, res) => {
    try {
        const { key } = req.params;
        const { value } = req.body;

        await db.setSetting(key, value);
        res.json({ success: true, data: { key, value } });
    } catch (error) {
        console.error('PUT /api/settings/:key error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
