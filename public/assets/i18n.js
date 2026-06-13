// Language System for Broadcast Graphics
const I18N = {
    currentLang: localStorage.getItem('bg_lang') || 'en',

    setLang(lang) {
        this.currentLang = lang;
        localStorage.setItem('bg_lang', lang);
        document.documentElement.lang = lang;
        this.apply();
    },

    t(key) {
        const translations = this.translations[this.currentLang];
        return translations && translations[key] ? translations[key] : key;
    },

    apply() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            const text = this.t(key);
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = text;
            } else {
                el.textContent = text;
            }
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            el.title = this.t(el.dataset.i18nTitle);
        });
    },

    translations: {
        en: {
            // Control Panel
            title: "Broadcast Graphics",
            subtitle: "Professional Lower Third System",
            connected: "Connected",
            disconnected: "Disconnected",
            hide: "Hide",
            newDesign: "New Design",
            totalPresets: "Total Presets",
            activeNow: "Active Now",
            lastModified: "Last Modified",
            outputStatus: "Output Status",
            ready: "Ready",
            active: "Active",
            savedPresets: "Saved Presets",
            searchPresets: "Search presets...",
            show: "Show",
            edit: "Edit",
            duplicate: "Duplicate",
            delete: "Delete",
            live: "LIVE",
            noPresets: "No Presets Yet",
            noPresetsDesc: "Create your first lower third graphic to get started",
            createNew: "Create New Preset",
            deleteConfirm: "Delete Preset?",
            deleteDesc: "This action cannot be undone. The preset will be permanently removed from the system.",
            cancel: "Cancel",
            deleteAction: "Delete",
            presetDeleted: "Preset deleted",
            presetDuplicated: "Preset duplicated",
            presetSaved: "Preset saved",
            presetsRefreshed: "Presets refreshed",
            showing: "Showing",
            graphicHidden: "Graphic hidden",
            failedLoad: "Failed to load presets",
            failedDelete: "Failed to delete preset",
            failedDuplicate: "Failed to duplicate preset",

            // Editor
            preview: "Preview",
            livePreview: "Live Preview",
            export: "Export",
            importFile: "Import",
            save: "Save",
            tools: "Tools",
            select: "Select",
            rectangle: "Rectangle",
            circle: "Circle",
            text: "Text",
            image: "Image",
            line: "Line",
            clock: "Clock",
            date: "Date",
            animationTimeline: "Animation Timeline",
            entrance: "Entrance",
            exit: "Exit",
            properties: "Properties",
            position: "Position",
            size: "Size",
            rotation: "Rotation",
            appearance: "Appearance",
            fill: "Fill",
            opacity: "Opacity",
            border: "Border",
            borderWidth: "Border Width",
            textContent: "Content",
            font: "Font",
            fontSize: "Size",
            weight: "Weight",
            align: "Align",
            letterSpacing: "Letter Spacing",
            lineHeight: "Line Height",
            animation: "Animation",
            duration: "Duration (ms)",
            delay: "Delay (ms)",
            easing: "Easing",
            layers: "Layers",
            noLayers: "No layers yet",
            selectObject: "Select an object to edit properties",
            editorNotReady: "Editor not ready. Please reload the page.",
            failedCreate: "Failed to create object",
            locked: "Layer locked",
            unlocked: "Layer unlocked",
            groupingSoon: "Grouping feature coming soon",
            presetSavedOk: "Preset saved successfully",
            presetExported: "Preset exported",
            presetImported: "Preset imported successfully",
            invalidFile: "Invalid preset file",
            failedLoadPreset: "Failed to load preset",
            livePreviewOn: "Live preview enabled",
            livePreviewOff: "Live preview disabled",
            noAnimation: "No entrance animation set",
            selectToPreview: "Select an object to preview",
            initFailed: "Editor Initialization Failed",
            initFailedDesc: "Konva.js could not be loaded. Please check your internet connection and reload the page.",
            reload: "Reload Page",
            scaleInfo: "1920 x 1080 (50% scale for editing) — Keep graphics inside the dashed border",
            safeArea: "Safe Area (90%)",

            // Output
            outputConnected: "Connected to broadcast server"
        },
        es: {
            // Control Panel
            title: "Gráficos de Broadcast",
            subtitle: "Sistema Profesional de Lower Thirds",
            connected: "Conectado",
            disconnected: "Desconectado",
            hide: "Ocultar",
            newDesign: "Nuevo Diseño",
            totalPresets: "Presets Totales",
            activeNow: "Activos Ahora",
            lastModified: "Última Modificación",
            outputStatus: "Estado de Salida",
            ready: "Listo",
            active: "Activo",
            savedPresets: "Presets Guardados",
            searchPresets: "Buscar presets...",
            show: "Mostrar",
            edit: "Editar",
            duplicate: "Duplicar",
            delete: "Eliminar",
            live: "EN VIVO",
            noPresets: "Aún No Hay Presets",
            noPresetsDesc: "Crea tu primer gráfico lower third para comenzar",
            createNew: "Crear Nuevo Preset",
            deleteConfirm: "¿Eliminar Preset?",
            deleteDesc: "Esta acción no se puede deshacer. El preset será eliminado permanentemente del sistema.",
            cancel: "Cancelar",
            deleteAction: "Eliminar",
            presetDeleted: "Preset eliminado",
            presetDuplicated: "Preset duplicado",
            presetSaved: "Preset guardado",
            presetsRefreshed: "Presets actualizados",
            showing: "Mostrando",
            graphicHidden: "Gráfico oculto",
            failedLoad: "Error al cargar presets",
            failedDelete: "Error al eliminar preset",
            failedDuplicate: "Error al duplicar preset",

            // Editor
            preview: "Vista Previa",
            livePreview: "Vista Previa en Vivo",
            export: "Exportar",
            importFile: "Importar",
            save: "Guardar",
            tools: "Herramientas",
            select: "Seleccionar",
            rectangle: "Rectángulo",
            circle: "Círculo",
            text: "Texto",
            image: "Imagen",
            line: "Línea",
            clock: "Reloj",
            date: "Fecha",
            animationTimeline: "Línea de Tiempo de Animación",
            entrance: "Entrada",
            exit: "Salida",
            properties: "Propiedades",
            position: "Posición",
            size: "Tamaño",
            rotation: "Rotación",
            appearance: "Apariencia",
            fill: "Relleno",
            opacity: "Opacidad",
            border: "Borde",
            borderWidth: "Ancho de Borde",
            textContent: "Contenido",
            font: "Fuente",
            fontSize: "Tamaño",
            weight: "Peso",
            align: "Alineación",
            letterSpacing: "Espaciado",
            lineHeight: "Interlineado",
            animation: "Animación",
            duration: "Duración (ms)",
            delay: "Retraso (ms)",
            easing: "Suavizado",
            layers: "Capas",
            noLayers: "Aún no hay capas",
            selectObject: "Selecciona un objeto para editar propiedades",
            editorNotReady: "Editor no listo. Por favor recarga la página.",
            failedCreate: "Error al crear objeto",
            locked: "Capa bloqueada",
            unlocked: "Capa desbloqueada",
            groupingSoon: "Función de agrupamiento próximamente",
            presetSavedOk: "Preset guardado exitosamente",
            presetExported: "Preset exportado",
            presetImported: "Preset importado exitosamente",
            invalidFile: "Archivo de preset inválido",
            failedLoadPreset: "Error al cargar preset",
            livePreviewOn: "Vista previa en vivo activada",
            livePreviewOff: "Vista previa en vivo desactivada",
            noAnimation: "No hay animación de entrada configurada",
            selectToPreview: "Selecciona un objeto para previsualizar",
            initFailed: "Error de Inicialización del Editor",
            initFailedDesc: "Konva.js no pudo cargarse. Por favor verifica tu conexión a internet y recarga la página.",
            reload: "Recargar Página",
            scaleInfo: "1920 x 1080 (escala 50% para edición) — Mantén los gráficos dentro del borde punteado",
            safeArea: "Área Segura (90%)",

            // Output
            outputConnected: "Conectado al servidor de broadcast"
        }
    }
};

// Auto-apply on load
document.addEventListener('DOMContentLoaded', () => {
    I18N.apply();
});
