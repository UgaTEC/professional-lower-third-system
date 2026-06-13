class SocketManager {
    constructor(io, db) {
        this.io = io;
        this.db = db;
        this.activeGraphic = null;
        this.previewGraphic = null;
        this.clients = {
            control: [],
            output: [],
            editor: []
        };
    }

    initialize() {
        this.io.on('connection', (socket) => {
            console.log(`Client connected: ${socket.id}`);

            // Identify client type
            socket.on('register', (data) => {
                const { clientType } = data;
                if (this.clients[clientType]) {
                    this.clients[clientType].push(socket.id);
                }
                socket.clientType = clientType;

                // Join room for this client type so io.to() works
                socket.join(clientType);
                console.log(`Registered ${clientType} client: ${socket.id}, joined room: ${clientType}`);

                // Send current state to new output clients
                if (clientType === 'output' && this.activeGraphic) {
                    socket.emit('showGraphic', this.activeGraphic);
                }
            });

            // Show graphic on output
            socket.on('showGraphic', async (data) => {
                try {
                    const { presetId, layoutData } = data;

                    // If there's an active graphic, trigger exit first
                    if (this.activeGraphic && this.activeGraphic.presetId !== presetId) {
                        console.log('[SocketManager] Broadcasting exitGraphic to all clients');
                    this.io.emit('exitGraphic', {
                            presetId: this.activeGraphic.presetId
                        });

                        // Wait for exit animation before showing new graphic
                        const exitDuration = this.activeGraphic.exitDuration || 500;
                        await this.delay(exitDuration + 100);
                    }

                    // Store new active graphic
                    this.activeGraphic = {
                        presetId,
                        layoutData,
                        timestamp: Date.now()
                    };

                    // Update preset status in database
                    await this.db.updatePreset(presetId, { is_active: 1 });

                    // Deactivate other presets
                    this.deactivateOtherPresets(presetId);

                    // Broadcast to all output clients
                    console.log('[SocketManager] Broadcasting showGraphic to all clients');
                    this.io.emit('showGraphic', {
                        presetId,
                        layoutData,
                        timestamp: Date.now()
                    });

                    // Notify control clients
                    this.io.to('control').emit('graphicShown', { presetId });

                    console.log(`Graphic shown: ${presetId}`);
                } catch (error) {
                    console.error('Error showing graphic:', error);
                    socket.emit('error', { message: 'Failed to show graphic' });
                }
            });

            // Hide current graphic
            socket.on('hideGraphic', async () => {
                if (this.activeGraphic) {
                    const presetId = this.activeGraphic.presetId;

                    // Trigger exit animation
                    console.log('[SocketManager] Broadcasting exitGraphic to all clients');
                    this.io.emit('exitGraphic', { presetId });

                    // Wait for exit animation
                    const exitDuration = this.activeGraphic.exitDuration || 500;
                    await this.delay(exitDuration + 100);

                    // Clear active graphic
                    this.activeGraphic = null;

                    // Update database
                    await this.db.updatePreset(presetId, { is_active: 0 });

                    // Notify all clients
                    console.log('[SocketManager] Broadcasting graphicHidden to all clients');
                    this.io.emit('graphicHidden');
                    this.io.to('control').emit('graphicHidden', { presetId });

                    console.log(`Graphic hidden: ${presetId}`);
                }
            });

            // Preview graphic (live updates while editing)
            socket.on('previewGraphic', (data) => {
                this.previewGraphic = data;
                console.log('[SocketManager] Broadcasting previewGraphic to all clients');
                    this.io.emit('previewGraphic', data);
                this.io.to('control').emit('previewUpdate', data);
            });

            // Update active graphic in real-time
            socket.on('updateGraphic', (data) => {
                if (this.activeGraphic && this.activeGraphic.presetId === data.presetId) {
                    this.activeGraphic.layoutData = data.layoutData;
                    console.log('[SocketManager] Broadcasting updateGraphic to all clients');
                    this.io.emit('updateGraphic', data);
                }
            });

            // Save preset
            socket.on('savePreset', async (data) => {
                try {
                    const { id, name, thumbnail, layout_json, category, tags } = data;

                    const existing = await this.db.getPreset(id);
                    if (existing) {
                        await this.db.updatePreset(id, { name, thumbnail, layout_json, category, tags });
                    } else {
                        await this.db.createPreset({ id, name, thumbnail, layout_json, category, tags });
                    }

                    socket.emit('presetSaved', { id, success: true });
                    this.io.to('control').emit('presetsUpdated');

                    console.log(`Preset saved: ${name} (${id})`);
                } catch (error) {
                    console.error('Error saving preset:', error);
                    socket.emit('error', { message: 'Failed to save preset' });
                }
            });

            // Delete preset
            socket.on('deletePreset', async (data) => {
                try {
                    const { id } = data;
                    await this.db.deletePreset(id);

                    socket.emit('presetDeleted', { id, success: true });
                    this.io.to('control').emit('presetsUpdated');

                    console.log(`Preset deleted: ${id}`);
                } catch (error) {
                    console.error('Error deleting preset:', error);
                    socket.emit('error', { message: 'Failed to delete preset' });
                }
            });

            // Duplicate preset
            socket.on('duplicatePreset', async (data) => {
                try {
                    const { sourceId, newId, newName } = data;
                    const source = await this.db.getPreset(sourceId);

                    if (source) {
                        await this.db.createPreset({
                            id: newId,
                            name: newName,
                            thumbnail: source.thumbnail,
                            layout_json: source.layout_json,
                            category: source.category,
                            tags: source.tags
                        });

                        socket.emit('presetDuplicated', { id: newId, success: true });
                        this.io.to('control').emit('presetsUpdated');
                    }
                } catch (error) {
                    console.error('Error duplicating preset:', error);
                    socket.emit('error', { message: 'Failed to duplicate preset' });
                }
            });

            // Get presets list
            socket.on('getPresets', async () => {
                try {
                    const presets = await this.db.getAllPresets();
                    socket.emit('presetsList', presets);
                } catch (error) {
                    console.error('Error getting presets:', error);
                    socket.emit('error', { message: 'Failed to get presets' });
                }
            });

            // Get settings
            socket.on('getSettings', async () => {
                try {
                    const settings = await this.db.getSetting('output_resolution');
                    socket.emit('settings', { output_resolution: settings });
                } catch (error) {
                    console.error('Error getting settings:', error);
                }
            });

            // Handle disconnect
            socket.on('disconnect', () => {
                console.log(`Client disconnected: ${socket.id}`);

                // Leave all rooms
                if (socket.clientType) {
                    socket.leave(socket.clientType);
                }

                // Remove from client lists
                Object.keys(this.clients).forEach(type => {
                    const index = this.clients[type].indexOf(socket.id);
                    if (index > -1) {
                        this.clients[type].splice(index, 1);
                    }
                });
            });
        });
    }

    async deactivateOtherPresets(activeId) {
        try {
            const presets = await this.db.getAllPresets();
            for (const preset of presets) {
                if (preset.id !== activeId && preset.is_active) {
                    await this.db.updatePreset(preset.id, { is_active: 0 });
                }
            }
        } catch (error) {
            console.error('Error deactivating presets:', error);
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

module.exports = SocketManager;
