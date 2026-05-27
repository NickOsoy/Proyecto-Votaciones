// Navigacion
function showSection(sectionId) {
    const sections = ['usuarios', 'mesas', 'votaciones', 'resultados', 'registrarVotos'];
    sections.forEach(id => {
        const element = document.getElementById(`${id}Section`);
        if (element) element.style.display = 'none';
    });
    
    document.getElementById(`${sectionId}Section`).style.display = 'block';
    
    if (sectionId === 'resultados') {
        loadResultadosSelect();
    }
    if (sectionId === 'registrarVotos') {
        loadRegistrarVotosData();
    }
}

// Users CRUD
function loadUsers() {
    const users = getUsers();
    const container = document.getElementById('usersList');
    
    if (currentUser.role !== 'admin') {
        container.innerHTML = '<p>Solo administradores pueden ver esta sección</p>';
        return;
    }
    
    container.innerHTML = users.map(user => `
        <div class="card-item">
            <div>
                <strong>${user.name}</strong><br>
                ${user.email} - Rol: ${user.role}
            </div>
            ${user.id > 3 ? `<button onclick="deleteUser(${user.id})">Eliminar</button>` : ''}
        </div>
    `).join('');
}

function showAddUserForm() {
    document.getElementById('addUserForm').style.display = 'block';
}

function hideAddUserForm() {
    document.getElementById('addUserForm').style.display = 'none';
    document.getElementById('newUserName').value = '';
    document.getElementById('newUserEmail').value = '';
    document.getElementById('newUserPassword').value = '';
}

function createUser() {
    const name = document.getElementById('newUserName').value;
    const email = document.getElementById('newUserEmail').value;
    const password = document.getElementById('newUserPassword').value;
    const role = document.getElementById('newUserRole').value;
    
    if (!name || !email || !password) {
        alert('Complete todos los campos');
        return;
    }
    
    const users = getUsers();
    const newUser = {
        id: getNextId(users),
        name,
        email,
        password,
        role
    };
    
    users.push(newUser);
    saveUsers(users);
    loadUsers();
    hideAddUserForm();
    alert('Usuario creado exitosamente');
}

function deleteUser(id) {
    let users = getUsers();
    users = users.filter(u => u.id !== id);
    saveUsers(users);
    loadUsers();
    alert('Usuario eliminado');
}

// Mesas CRUD
function loadMesas() {
    const mesas = getMesas();
    const users = getUsers();
    const container = document.getElementById('mesasList');
    
    container.innerHTML = mesas.map(mesa => {
        const encargado = users.find(u => u.id === mesa.encargadoId);
        return `
            <div class="card-item">
                <div>
                    <strong>${mesa.nombre}</strong><br>
                    Ubicación: ${mesa.ubicacion}<br>
                    Encargado: ${encargado ? encargado.name : 'Sin asignar'}
                </div>
                ${currentUser.role === 'admin' ? `<button onclick="deleteMesa(${mesa.id})">Eliminar</button>` : ''}
            </div>
        `;
    }).join('');
}

function showAddMesaForm() {
    if (currentUser.role !== 'admin') {
        alert('Solo administradores pueden crear mesas');
        return;
    }
    loadEncargadosSelect();
    document.getElementById('addMesaForm').style.display = 'block';
}

function hideAddMesaForm() {
    document.getElementById('addMesaForm').style.display = 'none';
}

function loadEncargadosSelect() {
    const users = getUsers();
    const mesaUsers = users.filter(u => u.role === 'mesa');
    const select = document.getElementById('mesaEncargado');
    select.innerHTML = '<option value="">Seleccione encargado</option>' +
        mesaUsers.map(u => `<option value="${u.id}">${u.name}</option>`).join('');
}

function createMesa() {
    const nombre = document.getElementById('mesaNombre').value;
    const ubicacion = document.getElementById('mesaUbicacion').value;
    const encargadoId = parseInt(document.getElementById('mesaEncargado').value);
    
    if (!nombre || !ubicacion || !encargadoId) {
        alert('Complete todos los campos');
        return;
    }
    
    const mesas = getMesas();
    const newMesa = {
        id: getNextId(mesas),
        nombre,
        ubicacion,
        encargadoId
    };
    
    mesas.push(newMesa);
    saveMesas(mesas);
    loadMesas();
    hideAddMesaForm();
    alert('Mesa creada exitosamente');
}

function deleteMesa(id) {
    let mesas = getMesas();
    mesas = mesas.filter(m => m.id !== id);
    saveMesas(mesas);
    loadMesas();
    alert('Mesa eliminada');
}

// Votaciones
function agregarOpcion() {
    const container = document.getElementById('opcionesContainer');
    const index = container.children.length - 1;
    const newInput = document.createElement('div');
    newInput.className = 'opcion-item';
    newInput.innerHTML = `<input type="text" placeholder="Opción ${index + 1}" id="opcion${index}">`;
    container.appendChild(newInput);
}

function crearVotacion() {
    const titulo = document.getElementById('votacionTitulo').value;
    const descripcion = document.getElementById('votacionDescripcion').value;
    const fechaInicio = document.getElementById('votacionFechaInicio').value;
    const fechaFin = document.getElementById('votacionFechaFin').value;
    
    const opciones = [];
    let i = 0;
    while (document.getElementById(`opcion${i}`)) {
        const val = document.getElementById(`opcion${i}`).value;
        if (val) opciones.push(val);
        i++;
    }
    
    if (!titulo || !descripcion || !fechaInicio || !fechaFin || opciones.length < 2) {
        alert('Complete todos los campos y agregue al menos 2 opciones');
        return;
    }
    
    const votaciones = getVotaciones();
    const newVotacion = {
        id: getNextId(votaciones),
        titulo,
        descripcion,
        fechaInicio,
        fechaFin,
        opciones,
        estado: 'activa'
    };
    
    votaciones.push(newVotacion);
    saveVotaciones(votaciones);
    loadVotaciones();
    
    // Clear form
    document.getElementById('votacionTitulo').value = '';
    document.getElementById('votacionDescripcion').value = '';
    document.getElementById('votacionFechaInicio').value = '';
    document.getElementById('votacionFechaFin').value = '';
    document.getElementById('opcionesContainer').innerHTML = `
        <h4>Opciones de voto</h4>
        <div class="opcion-item">
            <input type="text" placeholder="Opción 1" id="opcion0">
        </div>
    `;
    
    alert('Votación creada exitosamente');
}

function loadVotaciones() {
    const votaciones = getVotaciones();
    const container = document.getElementById('votacionesList');
    
    container.innerHTML = votaciones.map(v => `
        <div class="card-item">
            <div>
                <strong>${v.titulo}</strong><br>
                ${v.descripcion}<br>
                Fechas: ${v.fechaInicio} al ${v.fechaFin}<br>
                Opciones: ${v.opciones.join(', ')}<br>
                Estado: ${v.estado}
            </div>
            ${currentUser.role === 'admin' ? `<button onclick="eliminarVotacion(${v.id})">Eliminar</button>` : ''}
        </div>
    `).join('');
}

function eliminarVotacion(id) {
    let votaciones = getVotaciones();
    votaciones = votaciones.filter(v => v.id !== id);
    saveVotaciones(votaciones);
    loadVotaciones();
    alert('Votación eliminada');
}

// Resultados
function loadResultadosSelect() {
    const votaciones = getVotaciones();
    const select = document.getElementById('selectVotacionResultados');
    select.innerHTML = '<option value="">Seleccione una votación</option>' +
        votaciones.map(v => `<option value="${v.id}">${v.titulo}</option>`).join('');
}

function cargarResultados() {
    const votacionId = parseInt(document.getElementById('selectVotacionResultados').value);
    if (!votacionId) return;
    
    const votaciones = getVotaciones();
    const votacion = votaciones.find(v => v.id === votacionId);
    const votos = getVotos();
    const votosFiltrados = votos.filter(v => v.votacionId === votacionId);
    
    const resultados = {};
    votacion.opciones.forEach(op => { resultados[op] = 0; });
    
    votosFiltrados.forEach(voto => {
        resultados[voto.opcion] = (resultados[voto.opcion] || 0) + voto.cantidad;
    });
    
    const total = Object.values(resultados).reduce((a,b) => a+b, 0);
    
    const container = document.getElementById('resultadosChart');
    container.innerHTML = '<h3>Resultados:</h3>' + 
        Object.entries(resultados).map(([opcion, votos]) => {
            const porcentaje = total > 0 ? (votos / total * 100).toFixed(1) : 0;
            return `
                <div class="barra-resultado">
                    <strong>${opcion}</strong>
                    <div class="barra" style="width: ${porcentaje}%">${votos} votos (${porcentaje}%)</div>
                </div>
            `;
        }).join('');
    
    document.getElementById('resultadosDetalle').innerHTML = `<p><strong>Total de votos:</strong> ${total}</p>`;
}

// Registrar votos por mesa
function loadSelects() {
    const mesas = getMesas();
    const mesaSelect = document.getElementById('selectMesaVoto');
    mesaSelect.innerHTML = '<option value="">Seleccione una mesa</option>' +
        mesas.map(m => `<option value="${m.id}">${m.nombre}</option>`).join('');
}

function loadRegistrarVotosData() {
    loadSelects();
}

function cargarVotacionesPorMesa() {
    const votaciones = getVotaciones();
    const votacionSelect = document.getElementById('selectVotacionVoto');
    votacionSelect.innerHTML = '<option value="">Seleccione una votación</option>' +
        votaciones.map(v => `<option value="${v.id}">${v.titulo}</option>`).join('');
    
    votacionSelect.onchange = () => {
        const votacionId = parseInt(votacionSelect.value);
        const votacion = votaciones.find(v => v.id === votacionId);
        
        if (votacion) {
            const container = document.getElementById('votacionOpciones');
            container.innerHTML = '<h4>Ingrese votos por opción:</h4>' +
                votacion.opciones.map((op, idx) => `
                    <div>
                        <label>${op}:</label>
                        <input type="number" id="voto_${idx}" min="0" value="0" style="width:100px;">
                    </div>
                `).join('');
        }
    };
}

function registrarResultadoMesa() {
    const mesaId = parseInt(document.getElementById('selectMesaVoto').value);
    const votacionId = parseInt(document.getElementById('selectVotacionVoto').value);
    
    if (!mesaId || !votacionId) {
        alert('Seleccione mesa y votación');
        return;
    }
    
    const votaciones = getVotaciones();
    const votacion = votaciones.find(v => v.id === votacionId);
    
    if (!votacion) return;
    
    let votos = getVotos();
    
    for (let i = 0; i < votacion.opciones.length; i++) {
        const cantidad = parseInt(document.getElementById(`voto_${i}`).value) || 0;
        if (cantidad > 0) {
            votos.push({
                id: getNextId(votos),
                mesaId,
                votacionId,
                opcion: votacion.opciones[i],
                cantidad,
                fecha: new Date().toISOString()
            });
        }
    }
    
    saveVotos(votos);
    alert('Resultados registrados exitosamente');
    
    // Clear form
    document.getElementById('votacionOpciones').innerHTML = '';
    document.getElementById('selectMesaVoto').value = '';
    document.getElementById('selectVotacionVoto').value = '';
}