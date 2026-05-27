let currentUser = null;

function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorElement = document.getElementById('loginError');
    
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('mainPanel').style.display = 'block';
        
        // Update UI with user info
        document.getElementById('userEmail').innerText = user.name;
        const roleBadge = document.getElementById('userRoleBadge');
        roleBadge.innerText = user.role === 'admin' ? 'Administrador' : (user.role === 'votante' ? 'Votante' : 'Miembro de Mesa');
        roleBadge.className = `role-badge ${user.role}`;
        
        // Show/hide menu items based on role
        configureMenuByRole(user.role);
        
        // Load initial data
        loadUsers();
        loadMesas();
        loadVotaciones();
        loadSelects();
        
        showSection('usuarios');
    } else {
        errorElement.innerText = 'Credenciales incorrectas';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('mainPanel').style.display = 'none';
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}

function configureMenuByRole(role) {
    const adminBtns = ['btnUsuarios'];
    const mesaBtns = ['btnRegistrarVotos'];
    
    if (role === 'admin') {
        adminBtns.forEach(id => {
            document.getElementById(id).style.display = 'block';
        });
        document.getElementById('btnRegistrarVotos').style.display = 'block';
    } else if (role === 'mesa') {
        adminBtns.forEach(id => {
            document.getElementById(id).style.display = 'none';
        });
        document.getElementById('btnRegistrarVotos').style.display = 'block';
    } else {
        adminBtns.forEach(id => {
            document.getElementById(id).style.display = 'none';
        });
        document.getElementById('btnRegistrarVotos').style.display = 'none';
    }
}

// Check for saved session
window.addEventListener('load', () => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('mainPanel').style.display = 'block';
        configureMenuByRole(currentUser.role);
        loadUsers();
        loadMesas();
        loadVotaciones();
        loadSelects();
        showSection('usuarios');
    }
});