// Data dummy wisata
const dummyData = [
    {
        id: 1,
        nama: "Jakarta Aquarium",
        lokasi: "Ancol, Jakarta Utara",
        kategori: "Aquarium",
        deskripsi: "Jakarta Aquarium adalah akuarium terbesar di Asia Tenggara dengan koleksi ikan dan hewan laut yang menakjubkan.",
        harga: "350000-450000",
        jam_buka: "09.00 – 20.00 WIB",
        url_gambar: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop"
    },
    {
        id: 2,
        nama: "Monumen Nasional",
        lokasi: "Jakarta Pusat, DKI Jakarta",
        kategori: "Landmark",
        deskripsi: "Monumen Nasional adalah lambang kemerdekaan Indonesia yang ikonik dan bersejarah.",
        harga: "30000-50000",
        jam_buka: "08.00 – 17.00 WIB",
        url_gambar: "https://images.unsplash.com/photo-1548238975-eecb9d4a5f09?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        nama: "Trans Studio",
        lokasi: "Cibubur, Jawa Barat",
        kategori: "Hiburan",
        deskripsi: "Taman bermain indoor modern dengan berbagai wahana seru dan pertunjukan spektakuler.",
        harga: "200000-300000",
        jam_buka: "10.00 – 21.00 WIB",
        url_gambar: "https://i.imgur.com/5b6Xl4T.jpeg"
    },
    {
        id: 4,
        nama: "Kota Tua Jakarta",
        lokasi: "Jakarta Barat, DKI Jakarta",
        kategori: "Sejarah",
        deskripsi: "Area bersejarah yang menyimpan peninggalan zaman Belanda dengan arsitektur colonial yang indah.",
        harga: "25000-35000",
        jam_buka: "06.00 – 17.00 WIB",
        url_gambar: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=400&h=400&fit=crop"
    }
];

// =============================================
// DATA USER (SIMULASI DATABASE)
// =============================================
const users = [
    {
        id: 1,
        username: 'denita',
        email: 'user@wisata.com',
        password: 'user123',
        role: 'user'
    },
    {
        id: 2,
        username: 'Admin',
        email: 'admin@wisata.com',
        password: 'admin123',
        role: 'admin'
    }
];

// Inisialisasi localStorage saat halaman dimuat
function initializeData() {
    initializeUsers(); // Tambahkan ini
    
    // Cek apakah data sudah ada di localStorage
    if (!localStorage.getItem('wisataData')) {
        localStorage.setItem('wisataData', JSON.stringify(dummyData));
        console.log("✅ Data dummy berhasil diinisialisasi ke localStorage");
    }
    
    // Inisialisasi favorites jika belum ada
    if (!localStorage.getItem('favorites')) {
        localStorage.setItem('favorites', JSON.stringify([]));
    }
    
    // Inisialisasi login status
    if (!localStorage.getItem('isLoggedIn')) {
        localStorage.setItem('isLoggedIn', 'false');
    }
}

// Inisialisasi users data
function initializeUsers() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(users));
        console.log("✅ User data berhasil diinisialisasi");
    }
}

// Fungsi untuk mendapatkan semua data wisata
function getAllWisata() {
    return JSON.parse(localStorage.getItem('wisataData')) || [];
}

// Fungsi untuk mendapatkan wisata berdasarkan ID
function getWisataById(id) {
    const allWisata = getAllWisata();
    return allWisata.find(w => w.id === parseInt(id));
}

// Fungsi untuk menambah wisata baru
function addWisata(wisata) {
    const allWisata = getAllWisata();
    const newId = Math.max(...allWisata.map(w => w.id), 0) + 1;
    wisata.id = newId;
    allWisata.push(wisata);
    localStorage.setItem('wisataData', JSON.stringify(allWisata));
    return wisata;
}

// Fungsi untuk update wisata
function updateWisata(id, updatedWisata) {
    const allWisata = getAllWisata();
    const index = allWisata.findIndex(w => w.id === parseInt(id));
    if (index !== -1) {
        allWisata[index] = { ...allWisata[index], ...updatedWisata };
        localStorage.setItem('wisataData', JSON.stringify(allWisata));
        return allWisata[index];
    }
    return null;
}

// Fungsi untuk hapus wisata
function deleteWisata(id) {
    const allWisata = getAllWisata();
    const filteredWisata = allWisata.filter(w => w.id !== parseInt(id));
    localStorage.setItem('wisataData', JSON.stringify(filteredWisata));
    return true;
}

// Fungsi untuk mendapatkan favorites
function getFavorites() {
    return JSON.parse(localStorage.getItem('favorites')) || [];
}

// Fungsi untuk tambah ke favorites
function addToFavorites(id) {
    const favorites = getFavorites();
    if (!favorites.includes(id)) {
        favorites.push(id);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        return true;
    }
    return false;
}

// Fungsi untuk hapus dari favorites
function removeFromFavorites(id) {
    let favorites = getFavorites();
    favorites = favorites.filter(fav => fav !== id);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    return true;
}

// Fungsi untuk cek apakah wisata ada di favorites
function isFavorite(id) {
    return getFavorites().includes(id);
}

// =============================================
// VALIDASI LOGIN
// =============================================
function validateLogin(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    return user || null;  // Return user object atau null
}

// =============================================
// SIMPAN SESSION LOGIN
// =============================================
function setLoginSession(user) {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userRole', user.role);
    localStorage.setItem('userId', user.id);
    localStorage.setItem('username', user.username);
    localStorage.setItem('userEmail', user.email);
    
    // Update global variable
    isLoggedIn = true;
    currentRole = user.role;
}

// =============================================
// CEK STATUS LOGIN
// =============================================
function isUserLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// =============================================
// CEK APAKAH ADMIN
// =============================================
function isAdmin() {
    return localStorage.getItem('userRole') === 'admin';
}

// =============================================
// AMBIL DATA USER SAAT INI
// =============================================
function getCurrentUser() {
    return {
        id: localStorage.getItem('userId'),
        username: localStorage.getItem('username'),
        email: localStorage.getItem('userEmail'),
        role: localStorage.getItem('userRole')
    };
}

// Panggil inisialisasi
initializeData();