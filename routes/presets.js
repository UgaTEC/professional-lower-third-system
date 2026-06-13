const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const DatabaseService = require('../services/DatabaseService');

// Use singleton instance - ensure it's initialized
const db = new DatabaseService();

// Initialize on first use if not already done
db.initialize();

// Get all presets
router.get('/', async (req, res) => {
    try {
        const { category } = req.query;
        const presets = await db.getAllPresets(category);
        res.json({ success: true, data: presets });
    } catch (error) {
        console.error('GET /api/presets error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get single preset
router.get('/:id', async (req, res) => {
    try {
        const preset = await db.getPreset(req.params.id);
        if (!preset) {
            return res.status(404).json({ success: false, error: 'Preset not found' });
        }
        res.json({ success: true, data: preset });
    } catch (error) {
        console.error('GET /api/presets/:id error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create preset
router.post('/', async (req, res) => {
    try {
        const { name, thumbnail, layout_json, category, tags } = req.body;
        const id = uuidv4();

        const preset = {
            id,
            name: name || 'Untitled Preset',
            thumbnail: thumbnail || null,
            layout_json: layout_json || '{}',
            category: category || 'lower_third',
            tags: tags || ''
        };

        await db.createPreset(preset);
        res.status(201).json({ success: true, data: preset });
    } catch (error) {
        console.error('POST /api/presets error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Update preset
router.put('/:id', async (req, res) => {
    try {
        const { name, thumbnail, layout_json, category, tags } = req.body;
        const updates = {};

        if (name !== undefined) updates.name = name;
        if (thumbnail !== undefined) updates.thumbnail = thumbnail;
        if (layout_json !== undefined) updates.layout_json = layout_json;
        if (category !== undefined) updates.category = category;
        if (tags !== undefined) updates.tags = tags;

        const result = await db.updatePreset(req.params.id, updates);
        res.json({ success: true, data: result });
    } catch (error) {
        console.error('PUT /api/presets/:id error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Delete preset
router.delete('/:id', async (req, res) => {
    try {
        await db.deletePreset(req.params.id);
        res.json({ success: true, message: 'Preset deleted' });
    } catch (error) {
        console.error('DELETE /api/presets/:id error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Duplicate preset
router.post('/:id/duplicate', async (req, res) => {
    try {
        const source = await db.getPreset(req.params.id);
        if (!source) {
            return res.status(404).json({ success: false, error: 'Preset not found' });
        }

        const newId = uuidv4();
        const newName = req.body.name || `${source.name} (Copy)`;

        const newPreset = {
            id: newId,
            name: newName,
            thumbnail: source.thumbnail,
            layout_json: source.layout_json,
            category: source.category,
            tags: source.tags
        };

        await db.createPreset(newPreset);
        res.status(201).json({ success: true, data: newPreset });
    } catch (error) {
        console.error('POST /api/presets/:id/duplicate error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Export preset as JSON
router.get('/:id/export', async (req, res) => {
    try {
        const preset = await db.getPreset(req.params.id);
        if (!preset) {
            return res.status(404).json({ success: false, error: 'Preset not found' });
        }

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', `attachment; filename="${preset.name}.json"`);
        res.json({
            version: '1.0.0',
            exported_at: new Date().toISOString(),
            preset: {
                name: preset.name,
                category: preset.category,
                tags: preset.tags,
                layout: JSON.parse(preset.layout_json)
            }
        });
    } catch (error) {
        console.error('GET /api/presets/:id/export error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
