// Template untuk navigasi dinamis
const pages = {
    home: 'home.html',
    about: 'about.html'
};

function loadPage(pageName) {
    // Load halaman secara dinamis
}

// =============================================
// UPDATE: GUNAKAN FUNGSI DARI auth.js
// =============================================
let isLoggedIn = isUserLoggedIn(); // Dari auth.js

// =============================================
// FUNGSI RENDER HOME - Hapus hardcoded cards
// =============================================
function renderWisataCards() {
    const wisataGrid = document.querySelector('.wisata-grid');
    if (!wisataGrid) return; // Jika tidak ada di halaman ini, skip

    wisataGrid.innerHTML = ''; // Clear existing cards
    const allWisata = getAllWisata();

    allWisata.forEach(wisata => {
        const card = document.createElement('div');
        card.className = 'wisata-card';
        card.dataset.id = wisata.id;
        card.dataset.nama = wisata.nama.toLowerCase();

        const isFav = isFavorite(wisata.id);
        card.innerHTML = `
            <div class="card-content">
                <h3>${wisata.nama}</h3>
                
                <div class="card-image-wrapper">
                    <img src="${wisata.url_gambar}" alt="${wisata.nama}" class="card-image-circle">
                </div>
                
                <div class="card-footer">
                    <button class="btn btn-detail" onclick="goToDetail(${wisata.id})">
                        <i class="fas fa-info-circle"></i> Detail
                    </button>
                    <button class="btn btn-favorite ${isFav ? 'active' : ''}" onclick="toggleFavorite(${wisata.id}, event)">
                        <i class="fas ${isFav ? 'fas fa-heart' : 'far fa-heart'}"></i>
                    </button>
                </div>
            </div>
        `;

        wisataGrid.appendChild(card);
    });
}

// =============================================
// FUNGSI SEARCH & FILTER
// =============================================
function initSearchFunctionality() {
    const searchBars = document.querySelectorAll('.search-bar');
    
    searchBars.forEach(searchBar => {
        searchBar.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const wisataCards = document.querySelectorAll('.wisata-card');

            wisataCards.forEach(card => {
                const namaWisata = card.dataset.nama;
                if (namaWisata.includes(searchTerm)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// =============================================
// FUNGSI DETAIL WISATA
// =============================================
function goToDetail(id) {
    // Simpan ID ke sessionStorage
    sessionStorage.setItem('selectedWisataId', id);
    // Redirect ke halaman detail
    window.location.href = 'detail.html';
}

function renderDetailPage() {
    const wisataId = sessionStorage.getItem('selectedWisataId');
    if (!wisataId) {
        console.warn('ID wisata tidak ditemukan');
        return;
    }

    const wisata = getWisataById(wisataId);
    if (!wisata) {
        console.warn('Wisata tidak ditemukan');
        return;
    }

    // Update title halaman
    document.title = `Detail Wisata - ${wisata.nama}`;

    // Render detail card
    const detailTitle = document.querySelector('.detail-title');
    const detailImage = document.querySelector('#detail-image');
    const detailDesc = document.querySelector('#detail-desc');
    const detailLocation = document.querySelector('#detail-location');
    const detailHours = document.querySelector('#detail-hours');
    const detailPrice = document.querySelector('#detail-price');

    if (detailTitle) detailTitle.textContent = wisata.nama;
    if (detailImage) {
        detailImage.src = wisata.url_gambar;
        detailImage.alt = wisata.nama;
    }
    if (detailDesc) detailDesc.textContent = wisata.deskripsi;
    if (detailLocation) {
        detailLocation.textContent = wisata.lokasi;
    }
    if (detailHours) detailHours.textContent = wisata.jam_buka;
    if (detailPrice) detailPrice.textContent = `Rp${wisata.harga}`;

    // Setup favorite button di detail page
    const favCard = document.querySelector('.favorite-card');
    if (favCard) {
        const isFav = isFavorite(wisata.id);
        const favButton = favCard.querySelector('.btn-lihat');
        
        if (favButton) {
            favButton.onclick = function() {
                if (isLoggedIn) {
                    toggleFavorite(wisata.id, event);
                    alert(isFav ? 'Dihapus dari favorit' : 'Ditambahkan ke favorit');
                } else {
                    alert('Silakan login terlebih dahulu untuk menambahkan favorit');
                    window.location.href = 'login.html';
                }
            };
        }
    }
}

// =============================================
// FUNGSI FAVORITE - UPDATE DENGAN LOGIN CHECK
// =============================================
function toggleFavorite(id, event) {
    event?.preventDefault();
    event?.stopPropagation();

    if (!isUserLoggedIn()) { // Update: gunakan isUserLoggedIn()
        alert('Silakan login terlebih dahulu untuk menambahkan favorit');
        window.location.href = 'login.html';
        return;
    }

    const isFav = isFavorite(id);

    if (isFav) {
        removeFromFavorites(id);
    } else {
        addToFavorites(id);
    }

    // Update UI
    const button = event?.target.closest('.btn-favorite') || event?.target.closest('button');
    if (button) {
        button.classList.toggle('active');
        const icon = button.querySelector('i');
        if (icon) {
            icon.classList.toggle('fas');
            icon.classList.toggle('far');
        }
    }

    // Re-render jika di halaman favorit
    if (document.querySelector('.favorit-grid')) {
        renderFavoritPage();
    }
}

// =============================================
// FUNGSI FAVORIT PAGE
// =============================================
function renderFavoritPage() {
    const favoritGrid = document.querySelector('.favorit-grid');
    const favoritEmpty = document.querySelector('.favorit-empty');
    
    if (!favoritGrid) return;

    const favorites = getFavorites();
    const allWisata = getAllWisata();
    const favoriteWisata = allWisata.filter(w => favorites.includes(w.id));

    favoritGrid.innerHTML = '';

    if (favoriteWisata.length === 0) {
        favoritGrid.style.display = 'none';
        if (favoritEmpty) favoritEmpty.style.display = 'block';
        return;
    }

    if (favoritEmpty) favoritEmpty.style.display = 'none';
    favoritGrid.style.display = 'grid';

    favoriteWisata.forEach(wisata => {
        const card = document.createElement('div');
        card.className = 'favorit-card';

        card.innerHTML = `
            <div class="favorit-card-image">
                <img src="${wisata.url_gambar}" alt="${wisata.nama}">
                <button class="btn btn-favorite-toggle favorite-active" onclick="toggleFavorite(${wisata.id}, event)">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="favorit-card-content">
                <h3 class="favorit-card-title">${wisata.nama}</h3>
                <p class="favorit-card-location">
                    <i class="fas fa-map-pin"></i> ${wisata.lokasi}
                </p>
                <p class="favorit-card-price">
                    <i class="fas fa-money-bill"></i> Rp${wisata.harga}
                </p>
                <button class="btn btn-lihat-detail" onclick="goToDetail(${wisata.id})">
                    <i class="fas fa-arrow-right"></i> Lihat Detail
                </button>
            </div>
        `;

        favoritGrid.appendChild(card);
    });
}

// =============================================
// UPDATE: SETUP LOGIN FORM (dari auth.js)
// =============================================
function setupLoginForm() {
    // Logika sudah di auth.js, skip di sini jika sudah load auth.js
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;
    // Form sudah ditangani oleh auth.js
}

// =============================================
// FUNGSI KONTAK FORM
// =============================================
function setupKritikForm() {
    const kritikForm = document.getElementById('kritikForm');
    if (!kritikForm) return;

    kritikForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email-kritik').value;
        const pesan = document.getElementById('pesan').value;

        if (nama && email && pesan) {
            // Simpan ke sessionStorage
            const kritikData = {
                nama: nama,
                email: email,
                pesan: pesan,
                timestamp: new Date().toLocaleString()
            };

            sessionStorage.setItem('kritikData', JSON.stringify(kritikData));

            // Tampilkan success message
            document.getElementById('kritikForm').style.display = 'none';
            document.getElementById('successMessage').style.display = 'block';

            console.log('Kritik disimpan:', kritikData);
        }
    });
}

// =============================================
// INISIALISASI
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    // Update navbar status login
    updateNavbarLoginStatus();
    
    // Render home cards
    renderWisataCards();
    
    // Setup search
    initSearchFunctionality();
    
    // Setup forms
    setupKritikForm();
    
    // Render detail jika di halaman detail
    if (document.querySelector('.detail-page')) {
        renderDetailPage();
    }
    
    // Render favorit jika di halaman favorit
    if (document.querySelector('.favorit-page')) {
        renderFavoritPage();
    }
});

// =============================================
// TOGGLE PASSWORD VISIBILITY (untuk login)
// =============================================
function setupPasswordToggle() {
    const toggleButton = document.getElementById('togglePassword');
    if (!toggleButton) return;

    toggleButton.addEventListener('click', function() {
        const passwordInput = document.getElementById('password');
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            this.innerHTML = '<i class="fas fa-eye-slash"></i>';
        } else {
            passwordInput.type = 'password';
            this.innerHTML = '<i class="fas fa-eye"></i>';
        }
    });
}

// Setup password toggle saat halaman dimuat
document.addEventListener('DOMContentLoaded', setupPasswordToggle);