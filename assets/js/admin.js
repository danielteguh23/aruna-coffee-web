const API_BASE = '/api';
const SESSION_ADMIN_KEY = 'aruna_admin_session_v1';

const CATEGORY_LABELS = {
    creamy: 'Creamy Series',
    manual: 'Manual Brew',
    mocktail: 'Mocktail Coffee',
    espresso: 'Espresso Based',
    'non-coffee': 'Non Coffee'
};

const DEFAULT_CONTENT = {
    hero: {
        titleId: 'Menyesap Hangatnya Kabut &amp; <span class="italic text-gold-400 font-semibold">Kopi Asli Gunung Menir</span>',
        subtitleId: '<em>Where Coffee Meets Nature</em>. Temukan ketenangan di antara rimbun pepohonan dan semilir angin pegunungan Bogor. Setiap cangkir diracik dari biji kopi lokal pilihan lereng Gunung Menir.',
        imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80',
        statBeans: '100%',
        statAir: '21°C',
        socialHandle: '@arunacoffee_id'
    },
    about: {
        quoteId: '“Where Coffee Meets Nature: tempat secangkir kopi menyatu hangat dengan kabut Gunung Menir.”',
        titleId: 'Dari Tanah Subur Gunung Menir, Disangrai untuk Menenangkan Jiwa',
        p1Id: 'Mengusung semangat <strong>“Where Coffee Meets Nature”</strong>, <strong>Aruna Coffee Gunung Menir</strong> hadir sebagai ruang singgah bagi siapa saja yang merindukan jeda dari hiruk-pikuk perkotaan.',
        p2Id: 'Kami bermitra langsung dengan petani kopi lokal di sekitar lereng Gunung Menir dan kaki Gunung Salak. Mulai dari seduhan klasik <em>Kopi Hitam Kampung</em>, <em>Manual Brew V60 &amp; Specialty Beans</em>, hingga racikan segar <em>Mocktail Coffee</em> dan <em>Creamy Series</em>, semuanya diracik sepenuh hati.',
        image1Url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
        image2Url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
    },
    gallery: [
        {
            src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
            tagId: 'Area Teras Utama',
            titleId: 'Hangatnya Pagi di Teras Kabut',
            descId: 'Teras outdoor utama menghadap langsung ke lembah hijau Gunung Menir saat kabut pagi perlahan turun.'
        },
        {
            src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=85',
            tagId: 'Barista Craft',
            titleId: 'Seni Tuang Barista',
            descId: 'Setiap cangkir Espresso Based & Creamy Series diracik penuh ketelitian menggunakan biji kopi pilihan.'
        },
        {
            src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85',
            tagId: 'Indoor Area',
            titleId: 'Sudut Indoor Kayu',
            descId: 'Suasana hangat beraksen kayu alami yang nyaman untuk berbincang maupun bekerja remote.'
        },
        {
            src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85',
            tagId: 'Signature',
            titleId: 'Teman Bercengkerama di Kala Senja',
            descId: 'Nikmati Es Kopi Aruna dan racikan segar lainnya ditemani udara sejuk 21°C Gunung Menir.'
        }
    ],
    location: {
        address: 'Jl. Raya Gunung Menir No. 88, Desa Ciasihan / Cibening, Kec. Pamijahan - Ciampea, Kabupaten Bogor, Jawa Barat 16810',
        weekdaysHours: '09.00 - 21.00 WIB',
        weekendHours: '07.30 - 22.00 WIB',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gunung+Menir+Ciampea+Pamijahan+Bogor',
        whatsappNumber: '6281288994422'
    },
    menu: [
        { id: 1, name: "Es Kopi Aruna", category: "creamy", categoryLabel: "Creamy Series", hotPrice: null, icePrice: 22000, badge: { id: "Best Seller", en: "Best Seller" }, badgeColor: "bg-olive-700 text-cream-50", description: { id: "Es Kopi Susu Gula Aren Creamy (Palm Sugar Latte).", en: "Creamy Iced Palm Sugar Milk Coffee (Palm Sugar Latte)." }, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
        { id: 2, name: "Salted Caramel Latte", category: "creamy", categoryLabel: "Creamy Series", hotPrice: 25000, icePrice: 28000, badge: null, badgeColor: "", description: { id: "Kopi Susu Creamy dengan Syrup Caramel.", en: "Creamy Milk Coffee infused with Salted Caramel Syrup." }, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80" },
        { id: 3, name: "Butterscotch Latte", category: "creamy", categoryLabel: "Creamy Series", hotPrice: 25000, icePrice: 28000, badge: { id: "Favorit", en: "Favorite" }, badgeColor: "bg-terracotta-600 text-cream-50", description: { id: "Kopi Susu Creamy dengan Syrup Butterscotch.", en: "Creamy Milk Coffee infused with rich Butterscotch Syrup." }, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80" },
        { id: 4, name: "Hazelnut Latte", category: "creamy", categoryLabel: "Creamy Series", hotPrice: 25000, icePrice: 28000, badge: null, badgeColor: "", description: { id: "Kopi Susu Creamy dengan Syrup Hazelnut.", en: "Creamy Milk Coffee infused with roasted Hazelnut Syrup." }, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80" },
        { id: 5, name: "V60", category: "manual", categoryLabel: "Manual Brew", hotPrice: 30000, icePrice: null, badge: { id: "Manual Brew", en: "Manual Brew" }, badgeColor: "bg-olive-700 text-cream-50", description: { id: "Seduhan manual pour-over hangat untuk menonjolkan karakter alami biji kopi pilihan.", en: "Warm pour-over manual brew highlighting the clean, natural character of select beans." }, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80" },
        { id: 6, name: "Japanese Iced Coffee", category: "manual", categoryLabel: "Manual Brew", hotPrice: null, icePrice: 35000, badge: null, badgeColor: "", description: { id: "Seduhan manual langsung di atas es batu yang menyegarkan dengan aroma floral & fruity cerah.", en: "Flash-chilled manual brew dripped directly over ice for bright floral & fruity aromatics." }, image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80" },
        { id: 7, name: "Specialty Beans", category: "manual", categoryLabel: "Manual Brew", hotPrice: 45000, icePrice: 50000, badge: { id: "Rekomendasi Barista", en: "Barista's Pick" }, badgeColor: "bg-coffee-900 text-gold-400", description: { id: "Pilihan biji kopi single-origin specialty terbaik dengan profil rasa unik dan kompleks.", en: "Curated single-origin specialty coffee beans offering unique and complex tasting notes." }, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80" },
        { id: 8, name: "Kopi Hitam Kampung", category: "manual", categoryLabel: "Manual Brew", hotPrice: 13000, icePrice: null, badge: null, badgeColor: "", description: { id: "Kopi Hitam Tubruk.", en: "Traditional Indonesian Black Tubruk Coffee." }, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80" },
        { id: 9, name: "Kopi Susu Kampung", category: "manual", categoryLabel: "Manual Brew", hotPrice: 15000, icePrice: null, badge: null, badgeColor: "", description: { id: "Kopi Tubruk dengan Tambahan Susu Kental Manis.", en: "Traditional Tubruk Coffee sweetened with Condensed Milk." }, image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80" },
        { id: 10, name: "Americano Lemonade", category: "mocktail", categoryLabel: "Mocktail Coffee", hotPrice: null, icePrice: 27000, badge: { id: "Segar", en: "Refreshing" }, badgeColor: "bg-olive-700 text-cream-50", description: { id: "Americano dengan lemon syrup.", en: "Chilled Americano blended with zesty lemon syrup." }, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80" },
        { id: 11, name: "Sunset Berry Americano", category: "mocktail", categoryLabel: "Mocktail Coffee", hotPrice: null, icePrice: 30000, badge: { id: "Favorit", en: "Favorite" }, badgeColor: "bg-terracotta-600 text-cream-50", description: { id: "Americano dengan berry syrup.", en: "Iced Americano layered with sweet-tangy berry syrup." }, image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80" },
        { id: 12, name: "Peach Paradise", category: "mocktail", categoryLabel: "Mocktail Coffee", hotPrice: null, icePrice: 28000, badge: null, badgeColor: "", description: { id: "Americano dengan peach syrup.", en: "Crisp iced Americano paired with fragrant peach syrup." }, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80" },
        { id: 13, name: "Espresso", category: "espresso", categoryLabel: "Espresso Based", hotPrice: 20000, icePrice: null, badge: null, badgeColor: "", description: { id: "Ekstraksi kopi murni bercita rasa pekat dengan krema keemasan yang kaya.", en: "Pure concentrated coffee extraction topped with rich golden crema." }, image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80" },
        { id: 14, name: "Americano", category: "espresso", categoryLabel: "Espresso Based", hotPrice: 22000, icePrice: 25000, badge: null, badgeColor: "", description: { id: "Perpaduan espresso ganda dan air pegunungan segar dengan karakter bersih dan ringan.", en: "Double shot espresso balanced with crisp mountain water for a clean finish." }, image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80" },
        { id: 15, name: "Caffe Latte", category: "espresso", categoryLabel: "Espresso Based", hotPrice: 25000, icePrice: 28000, badge: null, badgeColor: "", description: { id: "Espresso lembut berpadu dengan susu segar yang hangat dan seimbang.", en: "Smooth espresso harmonized with steamed fresh milk." }, image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80" },
        { id: 16, name: "Cappuccino", category: "espresso", categoryLabel: "Espresso Based", hotPrice: 25000, icePrice: 28000, badge: null, badgeColor: "", description: { id: "Harmoni espresso, susu segar, dan busa susu tebal yang klasik.", en: "Classic balance of rich espresso, steamed milk, and velvety foam." }, image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80" },
        { id: 17, name: "Mocha", category: "espresso", categoryLabel: "Espresso Based", hotPrice: 27000, icePrice: 30000, badge: null, badgeColor: "", description: { id: "Kombinasi hangat antara espresso, cokelat artisan, dan susu segar.", en: "Warm blend of bold espresso, artisan chocolate, and creamy milk." }, image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80" },
        { id: 18, name: "Matcha Latte", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 23000, icePrice: 26000, badge: { id: "Non-Kopi Favorit", en: "Popular" }, badgeColor: "bg-olive-700 text-cream-50", description: { id: "Bubuk matcha hijau pilihan berpadu dengan susu segar yang menenangkan.", en: "Premium green matcha whisked with creamy fresh milk." }, image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80" },
        { id: 19, name: "Red Velvet", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 23000, icePrice: 26000, badge: null, badgeColor: "", description: { id: "Minuman creamy bercita rasa red velvet manis dan lembut tanpa kafein.", en: "Velvety sweet red velvet milk beverage, completely caffeine-free." }, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80" },
        { id: 20, name: "Chocolate", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 23000, icePrice: 26000, badge: null, badgeColor: "", description: { id: "Cokelat klasik yang pekat dan hangat, cocok dinikmati saat kabut sore.", en: "Rich classic chocolate, comforting during misty mountain afternoons." }, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80" },
        { id: 21, name: "Lemon Tea", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 15000, icePrice: 18000, badge: null, badgeColor: "", description: { id: "Teh pilihan dengan perasan lemon segar yang menyegarkan suasana.", en: "Select black tea infused with freshly squeezed lemon." }, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80" }
    ],
    updatedAt: null
};

let siteContent = structuredClone(DEFAULT_CONTENT);
let unpaidOrderCount = 0;

function getAdminAuthHeaders() {
    const session = getAdminSession();
    return {
        'Content-Type': 'application/json',
        Authorization: session ? `Bearer ${session.token}` : ''
    };
}

async function loadSiteContentFromDatabase() {
    try {
        const [contentRes, ordersRes] = await Promise.all([
            fetch(`${API_BASE}/content`, { cache: 'no-store' }),
            fetch(`${API_BASE}/orders`, { headers: getAdminAuthHeaders(), cache: 'no-store' })
        ]);

        if (contentRes.ok) {
            const parsed = await contentRes.json();
            siteContent = {
                hero: { ...DEFAULT_CONTENT.hero, ...(parsed.hero || {}) },
                about: { ...DEFAULT_CONTENT.about, ...(parsed.about || {}) },
                gallery: Array.isArray(parsed.gallery) && parsed.gallery.length === 4
                    ? DEFAULT_CONTENT.gallery.map((defItem, idx) => ({ ...defItem, ...(parsed.gallery[idx] || {}) }))
                    : structuredClone(DEFAULT_CONTENT.gallery),
                location: { ...DEFAULT_CONTENT.location, ...(parsed.location || {}) },
                menu: Array.isArray(parsed.menu) && parsed.menu.length > 0 ? parsed.menu : structuredClone(DEFAULT_CONTENT.menu),
                updatedAt: parsed.updatedAt
                    ? new Date(parsed.updatedAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
                    : null
            };
        }

        if (ordersRes.ok) {
            const ordersData = await ordersRes.json();
            const orders = Array.isArray(ordersData.orders) ? ordersData.orders : [];
            unpaidOrderCount = orders.filter(o => o.status === 'unpaid').length;
        }
    } catch (err) {
        console.warn('Gagal memuat data dari database:', err);
    }

    populateForms();
    renderAdminMenuList();
    updateSummaryStats();
}

async function persistSiteSettings(payload, message) {
    try {
        const res = await fetch(`${API_BASE}/content`, {
            method: 'PUT',
            headers: getAdminAuthHeaders(),
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.status === 401 || res.status === 403) {
            lockAdmin();
            return;
        }
        if (!res.ok) throw new Error(data.error || 'Gagal menyimpan perubahan ke database.');

        siteContent.updatedAt = new Date(data.updatedAt || Date.now()).toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit'
        });
        updateSummaryStats();
        showToast(message);
    } catch (err) {
        showToast(err.message || 'Gagal menyimpan perubahan.');
    }
}

function safeCreateIcons() {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
}

function formatRupiah(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

function updateSummaryStats() {
    document.getElementById('stat-menu-count').textContent = siteContent.menu.length;
    const uniqueCategories = new Set(siteContent.menu.map(item => item.category));
    document.getElementById('stat-category-count').textContent = uniqueCategories.size;

    const unpaidCount = unpaidOrderCount;
    document.getElementById('stat-unpaid-orders').textContent = unpaidCount;

    const badge = document.getElementById('admin-cashier-badge');
    if (badge) {
        if (unpaidCount > 0) {
            badge.textContent = unpaidCount;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }

    const statusEl = document.getElementById('stat-last-saved');
    statusEl.textContent = siteContent.updatedAt ? `Tersimpan ${siteContent.updatedAt}` : 'Default Bawaan';
}

function updateImagePreview(inputId, previewId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (input && preview) {
        preview.src = input.value.trim() || 'https://placehold.co/200x200/3E251A/F7F3EB?text=Preview';
    }
}

function populateForms() {
    document.getElementById('input-hero-title-id').value = siteContent.hero.titleId;
    document.getElementById('input-hero-subtitle-id').value = siteContent.hero.subtitleId;
    document.getElementById('input-hero-image').value = siteContent.hero.imageUrl;
    updateImagePreview('input-hero-image', 'preview-hero-image');
    document.getElementById('input-stat-beans').value = siteContent.hero.statBeans;
    document.getElementById('input-stat-air').value = siteContent.hero.statAir;
    document.getElementById('input-stat-social').value = siteContent.hero.socialHandle;

    document.getElementById('input-about-quote').value = siteContent.about.quoteId;
    document.getElementById('input-about-title').value = siteContent.about.titleId;
    document.getElementById('input-about-p1').value = siteContent.about.p1Id;
    document.getElementById('input-about-p2').value = siteContent.about.p2Id;
    document.getElementById('input-about-img-1').value = siteContent.about.image1Url;
    document.getElementById('input-about-img-2').value = siteContent.about.image2Url;
    updateImagePreview('input-about-img-1', 'preview-about-img-1');
    updateImagePreview('input-about-img-2', 'preview-about-img-2');

    document.getElementById('input-loc-address').value = siteContent.location.address;
    document.getElementById('input-loc-weekdays').value = siteContent.location.weekdaysHours;
    document.getElementById('input-loc-weekend').value = siteContent.location.weekendHours;
    document.getElementById('input-loc-maps').value = siteContent.location.mapsUrl;
    document.getElementById('input-loc-wa').value = siteContent.location.whatsappNumber;

    renderAdminGalleryGrid();
}

function switchAdminTab(tabName) {
    const tabs = ['hero', 'gallery', 'menu', 'location'];
    tabs.forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        const panel = document.getElementById(`panel-${t}`);
        const isActive = t === tabName;
        btn.setAttribute('aria-selected', String(isActive));
        if (isActive) {
            btn.className = 'admin-tab-btn px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-bold bg-olive-700 text-cream-50 transition';
            panel.classList.remove('hidden');
        } else {
            btn.className = 'admin-tab-btn px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-bold bg-cream-50 text-coffee-900 border border-cream-300 hover:bg-cream-200 transition';
            panel.classList.add('hidden');
        }
    });
}

async function saveHeroAndAbout(event) {
    event.preventDefault();
    siteContent.hero.titleId = document.getElementById('input-hero-title-id').value.trim();
    siteContent.hero.subtitleId = document.getElementById('input-hero-subtitle-id').value.trim();
    siteContent.hero.imageUrl = document.getElementById('input-hero-image').value.trim();
    siteContent.hero.statBeans = document.getElementById('input-stat-beans').value.trim();
    siteContent.hero.statAir = document.getElementById('input-stat-air').value.trim();
    siteContent.hero.socialHandle = document.getElementById('input-stat-social').value.trim();

    siteContent.about.quoteId = document.getElementById('input-about-quote').value.trim();
    siteContent.about.titleId = document.getElementById('input-about-title').value.trim();
    siteContent.about.p1Id = document.getElementById('input-about-p1').value.trim();
    siteContent.about.p2Id = document.getElementById('input-about-p2').value.trim();
    siteContent.about.image1Url = document.getElementById('input-about-img-1').value.trim();
    siteContent.about.image2Url = document.getElementById('input-about-img-2').value.trim();

    await persistSiteSettings(
        { hero: siteContent.hero, about: siteContent.about },
        'Konten Hero, Tentang Kami & Foto berhasil disimpan ke database.'
    );
}

function renderAdminGalleryGrid() {
    const container = document.getElementById('admin-gallery-grid');
    if (!container) return;

    container.innerHTML = siteContent.gallery.map((item, idx) => `
        <article class="p-5 rounded-2xl bg-cream-50 border border-cream-300 space-y-4">
            <div class="flex items-center gap-4">
                <img id="preview-gal-img-${idx}" src="${item.src}" alt="Preview Galeri ${idx + 1}" class="w-20 h-20 rounded-xl object-cover border border-cream-300 bg-cream-200 shrink-0">
                <div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-olive-800">Foto Galeri #${idx + 1}</span>
                    <h3 class="font-serif text-xl font-bold text-coffee-900">${item.titleId}</h3>
                </div>
            </div>

            <div>
                <label for="input-gal-src-${idx}" class="block text-xs font-semibold uppercase tracking-wider text-coffee-700 mb-1.5">URL Foto Galeri ${idx + 1}</label>
                <input type="url" id="input-gal-src-${idx}" value="${item.src}" oninput="updateImagePreview('input-gal-src-${idx}', 'preview-gal-img-${idx}')" required class="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-sm text-coffee-900">
            </div>

            ${idx === 0 ? `
            <div>
                <label for="input-gal-tag-0" class="block text-xs font-semibold uppercase tracking-wider text-coffee-700 mb-1.5">Label Tag (Kartu Utama)</label>
                <input type="text" id="input-gal-tag-0" value="${item.tagId || ''}" required class="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-sm text-coffee-900">
            </div>
            ` : ''}

            <div>
                <label for="input-gal-title-${idx}" class="block text-xs font-semibold uppercase tracking-wider text-coffee-700 mb-1.5">Judul Foto</label>
                <input type="text" id="input-gal-title-${idx}" value="${item.titleId}" required class="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-sm text-coffee-900">
            </div>

            <div>
                <label for="input-gal-desc-${idx}" class="block text-xs font-semibold uppercase tracking-wider text-coffee-700 mb-1.5">Deskripsi Lightbox</label>
                <textarea id="input-gal-desc-${idx}" rows="2" required class="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-sm text-coffee-900">${item.descId}</textarea>
            </div>
        </article>
    `).join('');
}

async function saveGallerySettings(event) {
    event.preventDefault();
    siteContent.gallery = siteContent.gallery.map((item, idx) => ({
        ...item,
        src: document.getElementById(`input-gal-src-${idx}`).value.trim(),
        tagId: idx === 0 ? document.getElementById('input-gal-tag-0').value.trim() : item.tagId,
        titleId: document.getElementById(`input-gal-title-${idx}`).value.trim(),
        descId: document.getElementById(`input-gal-desc-${idx}`).value.trim()
    }));

    await persistSiteSettings(
        { gallery: siteContent.gallery },
        'Foto & konten Galeri Suasana berhasil diperbarui di database.'
    );
    renderAdminGalleryGrid();
}

async function saveLocationSettings(event) {
    event.preventDefault();
    siteContent.location.address = document.getElementById('input-loc-address').value.trim();
    siteContent.location.weekdaysHours = document.getElementById('input-loc-weekdays').value.trim();
    siteContent.location.weekendHours = document.getElementById('input-loc-weekend').value.trim();
    siteContent.location.mapsUrl = document.getElementById('input-loc-maps').value.trim();
    siteContent.location.whatsappNumber = document.getElementById('input-loc-wa').value.trim();

    await persistSiteSettings(
        { location: siteContent.location },
        'Informasi Lokasi, Jam Buka & WhatsApp berhasil diperbarui di database.'
    );
}

function renderAdminMenuList() {
    const container = document.getElementById('admin-menu-list');
    const query = (document.getElementById('menu-search').value || '').toLowerCase().trim();
    const catFilter = document.getElementById('menu-category-filter').value;

    const filtered = siteContent.menu.filter(item => {
        const matchCat = catFilter === 'all' || item.category === catFilter;
        const matchQuery = !query || item.name.toLowerCase().includes(query) || item.description.id.toLowerCase().includes(query);
        return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-span-full p-10 rounded-2xl bg-cream-50 border border-cream-300 text-center space-y-2">
                <p class="font-serif text-xl font-bold text-coffee-900">Menu tidak ditemukan</p>
                <p class="text-sm text-coffee-700">Ubah kata kunci pencarian atau pilih kategori lain, atau tambahkan menu baru.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(item => `
        <article class="p-5 rounded-2xl bg-cream-50 border border-cream-300 flex flex-col justify-between gap-4">
            <div class="flex items-start gap-3.5">
                <img src="${item.image}" alt="${item.name}" width="72" height="72" class="w-18 h-18 w-[72px] h-[72px] rounded-xl object-cover shrink-0 bg-cream-200">
                <div class="min-w-0 flex-1">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-olive-800">${item.categoryLabel}</span>
                    <h3 class="font-serif text-xl font-bold text-coffee-900 truncate">${item.name}</h3>
                    <p class="text-xs text-coffee-700 line-clamp-2 mt-1">${item.description.id}</p>
                </div>
            </div>

            <div class="pt-3 border-t border-cream-200 flex items-center justify-between gap-3">
                <div class="text-xs space-y-0.5">
                    <p class="text-coffee-700">Hot: <strong class="text-coffee-900">${item.hotPrice ? formatRupiah(item.hotPrice) : '-'}</strong></p>
                    <p class="text-coffee-700">Ice: <strong class="text-coffee-900">${item.icePrice ? formatRupiah(item.icePrice) : '-'}</strong></p>
                </div>
                <div class="flex items-center gap-2">
                    <button type="button" onclick="openMenuModal(${item.id})" class="px-3.5 py-2 min-h-[44px] rounded-xl bg-cream-200 hover:bg-cream-300 text-coffee-900 text-xs font-bold transition">Edit</button>
                    <button type="button" onclick="deleteMenuItem(${item.id})" class="px-3.5 py-2 min-h-[44px] rounded-xl bg-terracotta-600/15 hover:bg-terracotta-600 text-terracotta-600 hover:text-cream-50 text-xs font-bold transition">Hapus</button>
                </div>
            </div>
        </article>
    `).join('');
}

function openMenuModal(itemId = null) {
    const modal = document.getElementById('menu-editor-modal');
    const title = document.getElementById('menu-modal-title');

    if (itemId !== null) {
        const item = siteContent.menu.find(m => m.id === itemId);
        if (!item) return;
        title.textContent = `Edit Menu: ${item.name}`;
        document.getElementById('edit-menu-id').value = item.id;
        document.getElementById('edit-menu-name').value = item.name;
        document.getElementById('edit-menu-category').value = item.category;
        document.getElementById('edit-menu-hot').value = item.hotPrice || '';
        document.getElementById('edit-menu-ice').value = item.icePrice || '';
        document.getElementById('edit-menu-desc').value = item.description.id;
        document.getElementById('edit-menu-image').value = item.image;
    } else {
        title.textContent = 'Tambah Menu Baru';
        document.getElementById('edit-menu-id').value = '';
        document.getElementById('edit-menu-name').value = '';
        document.getElementById('edit-menu-category').value = 'creamy';
        document.getElementById('edit-menu-hot').value = '';
        document.getElementById('edit-menu-ice').value = '';
        document.getElementById('edit-menu-desc').value = '';
        document.getElementById('edit-menu-image').value = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80';
    }

    updateImagePreview('edit-menu-image', 'preview-menu-image');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.getElementById('edit-menu-name').focus();
}

function closeMenuModal() {
    const modal = document.getElementById('menu-editor-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

async function saveMenuItem(event) {
    event.preventDefault();
    const idRaw = document.getElementById('edit-menu-id').value;
    const name = document.getElementById('edit-menu-name').value.trim();
    const category = document.getElementById('edit-menu-category').value;
    const hotVal = parseInt(document.getElementById('edit-menu-hot').value, 10);
    const iceVal = parseInt(document.getElementById('edit-menu-ice').value, 10);
    const desc = document.getElementById('edit-menu-desc').value.trim();
    const image = document.getElementById('edit-menu-image').value.trim();

    if (!hotVal && !iceVal) {
        showToast('Isi minimal satu harga (Hot atau Ice).');
        return;
    }

    const hotPrice = Number.isFinite(hotVal) && hotVal > 0 ? hotVal : null;
    const icePrice = Number.isFinite(iceVal) && iceVal > 0 ? iceVal : null;

    try {
        if (idRaw) {
            const id = parseInt(idRaw, 10);
            const res = await fetch(`${API_BASE}/menu`, {
                method: 'PUT',
                headers: getAdminAuthHeaders(),
                body: JSON.stringify({
                    id,
                    name,
                    category,
                    categoryLabel: CATEGORY_LABELS[category] || category,
                    hotPrice,
                    icePrice,
                    description: { id: desc, en: desc },
                    image
                })
            });
            const data = await res.json();
            if (!res.ok || !data.item) throw new Error(data.error || 'Gagal memperbarui menu.');

            const idx = siteContent.menu.findIndex(m => m.id === id);
            if (idx !== -1) siteContent.menu[idx] = data.item;
            showToast(`Menu "${name}" berhasil diperbarui di database.`);
        } else {
            const res = await fetch(`${API_BASE}/menu`, {
                method: 'POST',
                headers: getAdminAuthHeaders(),
                body: JSON.stringify({
                    name,
                    category,
                    categoryLabel: CATEGORY_LABELS[category] || category,
                    hotPrice,
                    icePrice,
                    description: { id: desc, en: desc },
                    image
                })
            });
            const data = await res.json();
            if (!res.ok || !data.item) throw new Error(data.error || 'Gagal menambah menu.');

            siteContent.menu.unshift(data.item);
            showToast(`Menu baru "${name}" ditambahkan ke database.`);
        }

        closeMenuModal();
        renderAdminMenuList();
        updateSummaryStats();
    } catch (err) {
        showToast(err.message || 'Gagal menyimpan menu.');
    }
}

async function deleteMenuItem(itemId) {
    const item = siteContent.menu.find(m => m.id === itemId);
    if (!item) return;

    try {
        const res = await fetch(`${API_BASE}/menu?id=${encodeURIComponent(itemId)}`, {
            method: 'DELETE',
            headers: { Authorization: getAdminAuthHeaders().Authorization }
        });
        if (!res.ok) throw new Error('Gagal menghapus menu dari database.');

        siteContent.menu = siteContent.menu.filter(m => m.id !== itemId);
        renderAdminMenuList();
        updateSummaryStats();
        showToast(`Menu "${item.name}" dihapus dari database.`);
    } catch (err) {
        showToast(err.message || 'Gagal menghapus menu.');
    }
}

async function resetAllContent() {
    siteContent.hero = structuredClone(DEFAULT_CONTENT.hero);
    siteContent.about = structuredClone(DEFAULT_CONTENT.about);
    siteContent.gallery = structuredClone(DEFAULT_CONTENT.gallery);
    siteContent.location = structuredClone(DEFAULT_CONTENT.location);

    await persistSiteSettings(
        {
            hero: siteContent.hero,
            about: siteContent.about,
            gallery: siteContent.gallery,
            location: siteContent.location
        },
        'Konten Hero, Tentang Kami, Galeri & Lokasi dikembalikan ke default.'
    );
    populateForms();
}

let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast-notification');
    document.getElementById('toast-message').textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 3000);
}

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const modal = document.getElementById('menu-editor-modal');
    if (modal && !modal.classList.contains('hidden')) closeMenuModal();
});

function getAdminSession() {
    try {
        const raw = sessionStorage.getItem(SESSION_ADMIN_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.token && (parsed.role === 'owner' || parsed.role === 'manager')) {
            return parsed;
        }
        return null;
    } catch {
        return null;
    }
}

function applyAdminLockState() {
    const lockScreen = document.getElementById('admin-lock-screen');
    const header = document.getElementById('admin-header');
    const main = document.getElementById('main-content');
    const roleBadge = document.getElementById('admin-role-badge');
    const session = getAdminSession();

    if (session) {
        lockScreen.classList.add('hidden');
        header.classList.remove('hidden');
        main.classList.remove('hidden');
        if (roleBadge) {
            roleBadge.textContent = session.role === 'owner' ? 'Owner' : 'Manager';
        }
        loadSiteContentFromDatabase();
    } else {
        lockScreen.classList.remove('hidden');
        header.classList.add('hidden');
        main.classList.add('hidden');
        const pwInput = document.getElementById('admin-password-input');
        if (pwInput) {
            pwInput.value = '';
            pwInput.focus();
        }
    }
    safeCreateIcons();
}

async function unlockAdmin(event) {
    event.preventDefault();
    const roleSelect = document.getElementById('admin-role-select');
    const pwInput = document.getElementById('admin-password-input');
    const errorEl = document.getElementById('admin-auth-error');
    const role = roleSelect.value;
    const entered = (pwInput.value || '').trim();

    try {
        const res = await fetch(`${API_BASE}/auth`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'admin', role, password: entered })
        });
        const data = await res.json();
        if (!res.ok || !data.token) {
            throw new Error(data.error || 'Password salah untuk peran yang dipilih.');
        }

        sessionStorage.setItem(SESSION_ADMIN_KEY, JSON.stringify({ role: data.role, token: data.token }));
        errorEl.classList.add('hidden');
        pwInput.classList.remove('border-terracotta-600');
        applyAdminLockState();
        showToast(`Selamat datang, ${data.role === 'owner' ? 'Owner' : 'Manager'}.`);
    } catch (err) {
        errorEl.textContent = err.message || 'Password salah untuk peran yang dipilih. Silakan coba lagi.';
        errorEl.classList.remove('hidden');
        pwInput.classList.add('border-terracotta-600');
        pwInput.select();
    }
}

function lockAdmin() {
    sessionStorage.removeItem(SESSION_ADMIN_KEY);
    closeMenuModal();
    applyAdminLockState();
    showToast('Admin Dashboard dikunci.');
}

function toggleAdminPasswordVisibility() {
    const pwInput = document.getElementById('admin-password-input');
    const eyeIcon = document.getElementById('admin-password-eye');
    const isPassword = pwInput.type === 'password';
    pwInput.type = isPassword ? 'text' : 'password';
    if (eyeIcon) {
        eyeIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
        safeCreateIcons();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const pwInput = document.getElementById('admin-password-input');
    if (pwInput) {
        pwInput.addEventListener('input', () => {
            const errorEl = document.getElementById('admin-auth-error');
            if (errorEl) errorEl.classList.add('hidden');
            pwInput.classList.remove('border-terracotta-600');
        });
    }
    applyAdminLockState();
});
