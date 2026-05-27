// Data persistence using localStorage
const STORAGE_KEYS = {
    USERS: 'voting_users',
    MESAS: 'voting_mesas',
    VOTACIONES: 'voting_votaciones',
    VOTOS: 'voting_votos'
};

// Initialize default data
function initData() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        const defaultUsers = [
            { id: 1, name: 'Administrador', email: 'admin@votaciones.com', password: 'admin123', role: 'admin' },
            { id: 2, name: 'Votante Juan', email: 'voter@votaciones.com', password: 'voter123', role: 'votante' },
            { id: 3, name: 'Mesa Central', email: 'mesa@votaciones.com', password: 'mesa123', role: 'mesa' }
        ];
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
    }
    
    if (!localStorage.getItem(STORAGE_KEYS.MESAS)) {
        const defaultMesas = [
            { id: 1, nombre: 'Mesa 1 - Centro', ubicacion: 'Centro Cívico', encargadoId: 3 }
        ];
        localStorage.setItem(STORAGE_KEYS.MESAS, JSON.stringify(defaultMesas));
    }
    
    if (!localStorage.getItem(STORAGE_KEYS.VOTACIONES)) {
        const defaultVotaciones = [
            { 
                id: 1, 
                titulo: 'Elección de Representante', 
                descripcion: 'Votación para elegir al representante estudiantil',
                fechaInicio: '2024-01-01',
                fechaFin: '2024-12-31',
                opciones: ['Juan Pérez', 'María García', 'Carlos López'],
                estado: 'activa'
            }
        ];
        localStorage.setItem(STORAGE_KEYS.VOTACIONES, JSON.stringify(defaultVotaciones));
    }
    
    if (!localStorage.getItem(STORAGE_KEYS.VOTOS)) {
        localStorage.setItem(STORAGE_KEYS.VOTOS, JSON.stringify([]));
    }
}

function getUsers() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
}

function saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getMesas() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.MESAS));
}

function saveMesas(mesas) {
    localStorage.setItem(STORAGE_KEYS.MESAS, JSON.stringify(mesas));
}

function getVotaciones() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.VOTACIONES));
}

function saveVotaciones(votaciones) {
    localStorage.setItem(STORAGE_KEYS.VOTACIONES, JSON.stringify(votaciones));
}

function getVotos() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.VOTOS));
}

function saveVotos(votos) {
    localStorage.setItem(STORAGE_KEYS.VOTOS, JSON.stringify(votos));
}

// Helper functions
function getNextId(items) {
    return items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
}

initData();