// =============================================
// SIMULASI LOGIN STATUS
// =============================================
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
let currentRole = localStorage.getItem('userRole') || 'user';

// =============================================
// SWITCH ROLE (User/Admin)
// =============================================
function switchRole(role) {
    currentRole = role;
    
    // Update active tab
    document.querySelectorAll('.role-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.closest('.role-tab').classList.add('active');

    // Update demo credentials
    const demoUser = document.getElementById('demoUser');
    const demoAdmin = document.getElementById('demoAdmin');

    if (role === 'user') {
        if (demoUser) demoUser.style.display = 'block';
        if (demoAdmin) demoAdmin.style.display = 'none';
    } else {
        if (demoUser) demoUser.style.display = 'none';
        if (demoAdmin) demoAdmin.style.display = 'block';
    }

    // Clear form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.reset();
    hideAlert();
}

// =============================================
// TOGGLE PASSWORD VISIBILITY
// =============================================
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = event.target.closest('.toggle-password').querySelector('i');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// =============================================
// ALERT FUNCTIONS
// =============================================
function showAlert(message, type = 'error') {
    const alertBox = document.getElementById('alertBox');
    if (!alertBox) return;
    
    alertBox.textContent = message;
    alertBox.className = `alert ${type} show`;
    
    // Auto hide success alert
    if (type === 'success') {
        setTimeout(() => {
            hideAlert();
        }, 2000);
    }
}

function hideAlert() {
    const alertBox = document.getElementById('alertBox');
    if (!alertBox) return;
    alertBox.className = 'alert';
}

// =============================================
// SETUP LOGIN FORM
// =============================================
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // Validasi input
        if (!email || !password) {
            showAlert('Email dan password tidak boleh kosong!', 'error');
            return;
        }

        // Validasi login
        const user = validateLogin(email, password);

        if (!user) {
            showAlert('Email atau password salah!', 'error');
            return;
        }

        // Cek role sesuai tab
        if (user.role !== currentRole) {
            showAlert(`User ini adalah ${user.role}, bukan ${currentRole}!`, 'error');
            return;
        }

        // Login berhasil
        setLoginSession(user);
        showAlert('✅ Login berhasil! Silahkan tunggu...', 'success');

        // Redirect
        setTimeout(() => {
            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'favorit.html';
            }
        }, 1500);
    });
}

// =============================================
// CHECK LOGIN STATUS & REDIRECT
// =============================================
function protectAdminPage() {
    if (!isUserLoggedIn() || !isAdmin()) {
        alert('⛔ Akses ditolak! Hanya admin yang bisa mengakses halaman ini.');
        window.location.href = 'login.html';
    }
}

function protectUserPage() {
    if (!isUserLoggedIn()) {
        alert('⛔ Anda harus login terlebih dahulu untuk mengakses halaman ini!');
        window.location.href = 'login.html';
    }
}

// =============================================
// UPDATE NAVBAR UNTUK LOGIN/LOGOUT
// =============================================
function updateNavbarLoginStatus() {
    const loginBtn = document.querySelector('.btn-login');
    if (!loginBtn) {
        console.warn('Button login tidak ditemukan di DOM');
        return;
    }

    if (isUserLoggedIn()) {
        // ✅ SUDAH LOGIN - Tampilkan username & role
        const user = getCurrentUser();
        const username = user.username || 'User';
        const role = user.role || 'user';
        
        loginBtn.innerHTML = `
            <i class="fas fa-user-circle"></i> ${username} <span style="font-size: 0.85rem; opacity: 0.8;">(${role})</span>
        `;
        loginBtn.style.backgroundColor = '#667eea';
        loginBtn.style.color = 'white';
        loginBtn.style.cursor = 'pointer';
        loginBtn.title = 'Klik untuk logout';
    } else {
        // ❌ BELUM LOGIN - Tampilkan Login button
        loginBtn.innerHTML = `
            <i class="fas fa-sign-in-alt"></i> Login
        `;
        loginBtn.style.backgroundColor = '';
        loginBtn.style.color = '';
        loginBtn.style.cursor = 'pointer';
        loginBtn.title = 'Klik untuk login';
    }
}

// =============================================
// LOGOUT FUNCTION
// =============================================
function logout() {
    // Hapus semua session data dari localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    localStorage.removeItem('userEmail');
    
    // Update global variable
    isLoggedIn = false;
    currentRole = 'user';
    
    console.log('✅ Logout berhasil');
}

// =============================================
// HANDLE LOGIN BUTTON CLICK (Global)
// =============================================
function handleLoginClick() {
    if (isUserLoggedIn()) {
        // Jika sudah login, tampil confirm dialog
        if (confirm(`👤 ${getCurrentUser().username} (${getCurrentUser().role})\n\nApakah Anda ingin logout?`)) {
            logout();
            location.reload();
        }
    } else {
        // Jika belum login, redirect ke login.html
        window.location.href = 'login.html';
    }
}

// =============================================
// INISIALISASI
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    // Update navbar login status
    updateNavbarLoginStatus();

    // Setup login form jika di halaman login
    if (document.getElementById('loginForm')) {
        setupLoginForm();
    }

    // Proteksi halaman admin
    if (document.body.classList.contains('admin-page')) {
        protectAdminPage();
    }
});