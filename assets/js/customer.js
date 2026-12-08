// Nomor WhatsApp resmi kedai (format internasional tanpa +)
let WHATSAPP_NUMBER = "6281288994422";
const STORAGE_CONTENT_KEY = 'aruna_site_content_v1';

// State Bahasa Aktif ('id' atau 'en')
let currentLang = 'id';

// Kamus Terjemahan Lengkap Indonesia & Inggris
const i18nDict = {
    id: {
        nav_about: "Tentang Kami",
        nav_menu: "Our Menu",
        nav_facilities: "Suasana & Fasilitas",
        nav_gallery: "Galeri",
        nav_reservation: "Lokasi & Reservasi",
        nav_book: "Reservasi Meja",
        nav_book_now: "Reservasi Meja Sekarang",
        hero_title: 'Menyesap Hangatnya Kabut &amp; <span class="italic text-gold-400 font-semibold">Kopi Asli Gunung Menir</span>',
        hero_subtitle: '<em>Where Coffee Meets Nature</em>. Temukan ketenangan di antara rimbun pepohonan dan semilir angin pegunungan Bogor. Setiap cangkir diracik dari biji kopi lokal pilihan lereng Gunung Menir.',
        hero_cta_menu: "Lihat Our Menu",
        hero_cta_book: "Reservasi Tempat",
        hero_stat_beans: "Biji Lokal Pilihan",
        hero_stat_air: "Sejuk Alam Asri",
        hero_stat_social: "IG & TikTok Resmi",
        about_quote: "“Where Coffee Meets Nature: tempat secangkir kopi menyatu hangat dengan kabut Gunung Menir.”",
        about_eyebrow: "Cerita & Filosofi Kami",
        about_title: "Dari Tanah Subur Gunung Menir, Disangrai untuk Menenangkan Jiwa",
        about_p1: 'Mengusung semangat <strong>“Where Coffee Meets Nature”</strong>, <strong>Aruna Coffee Gunung Menir</strong> hadir sebagai ruang singgah bagi siapa saja yang merindukan jeda dari hiruk-pikuk perkotaan.',
        about_p2: 'Kami bermitra langsung dengan petani kopi lokal di sekitar lereng Gunung Menir dan kaki Gunung Salak. Mulai dari seduhan klasik <em>Kopi Hitam Kampung</em>, <em>Manual Brew V60 &amp; Specialty Beans</em>, hingga racikan segar <em>Mocktail Coffee</em> dan <em>Creamy Series</em>, semuanya diracik sepenuh hati.',
        about_pillar1_t: "Petik Merah Lokal",
        about_pillar1_d: "Kemitraan adil bersama petani kopi lereng Gunung Menir.",
        about_pillar2_t: "Sangrai Artisan",
        about_pillar2_d: "Disangrai segar setiap pekan untuk profil rasa terbaik.",
        about_pillar3_t: "Nuansa Kabut Alam",
        about_pillar3_d: "Dikelilingi pepohonan rindang dan panorama bukit kapur.",
        menu_subtitle: 'Pilih kategori minuman, tentukan varian <strong>Hot</strong> atau <strong>Ice</strong> yang tersedia, lalu tambahkan <strong>Add On</strong> sesuai seleramu. Harga tercantum dalam Ribu Rupiah (K).',
        filter_all: "Semua Menu",
        addon_subtitle: "Sempurnakan racikan kopimu dengan tambahan pilihan",
        addon_hint: "Klik untuk tambahkan ke pesanan",
        menu_banner_title: "Ingin Pesan Lebih Cepat Tanpa Antre?",
        menu_banner_desc: "Pilih varian Hot/Ice dan Add On favoritmu di atas, lalu kirim daftar pesanan langsung ke kasir Aruna Coffee via WhatsApp.",
        menu_banner_btn: "Lihat Daftar Pesanan",
        card_variant: "Varian",
        card_add: "Tambah",
        fac_eyebrow: "Kenyamanan & Pengalaman",
        fac_title: "Ruang Singgah Nyaman di Pelukan Alam Gunung Menir",
        fac_subtitle: "Dirancang agar selaras dengan kontur alam pegunungan, cocok untuk bekerja dari alam (WFA), bercengkerama bersama keluarga, hingga melepas penat akhir pekan.",
        fac1_t: "Area Outdoor View Pegunungan",
        fac1_d: "Teras kayu terbuka menghadap langsung ke bentang perbukitan hijau dan kabut sore Gunung Menir yang menenangkan.",
        fac2_t: "Indoor Cozy & Wi-Fi Kencang",
        fac2_d: "Ruang dalam beraksen kayu hangat dengan banyak stopkontak dan koneksi Wi-Fi stabil untuk kerja remote atau diskusi santai.",
        fac3_t: "Musala Bersih & Nyaman",
        fac3_d: "Fasilitas ibadah yang terjaga kebersihannya, lengkap dengan tempat wudu yang terpisah dan perlengkapan salat.",
        fac4_t: "Area Parkir Luas & Aman",
        fac4_d: "Kapasitas parkir memadai untuk kendaraan roda dua, mobil keluarga, hingga rombongan touring sepeda dan motor.",
        fac5_t: "Spot Foto Estetik Alami",
        fac5_d: "Setiap sudut dirancang dengan estetika rustik-tropis berlatar kabut, taman pakis, dan cahaya senja keemasan.",
        fac6_t: "Live Acoustic Akhir Pekan",
        fac6_d: "Alunan musik akustik syahdu setiap Sabtu & Minggu sore menemani hangatnya secangkir kopi di tengah sejuknya udara.",
        gal_eyebrow: "Potret Momen",
        gal_title: "Galeri Suasana Aruna",
        gal_subtitle: "Klik pada foto untuk melihat detail suasana sudut kedai, kehangatan seduhan, dan panorama Gunung Menir lebih dekat.",
        gal1_tag: "Area Teras Utama",
        gal1_title: "Hangatnya Pagi di Teras Kabut",
        gal2_title: "Seni Tuang Barista",
        gal3_title: "Sudut Indoor Kayu",
        gal4_title: "Teman Bercengkerama di Kala Senja",
        testi_eyebrow: "Kata Mereka",
        testi_title: "Cerita Hangat Pengunjung",
        testi1_quote: "“Hidden gem terbaik di kawasan Gunung Menir! Datang jam 4 sore pas kabut mulai turun, pesan Es Kopi Aruna sama Sunset Berry Americano. Rasanya segar dan udaranya sejuk banget.”",
        testi1_role: "Pengunjung dari Bogor Kota",
        testi2_quote: "“Tempatnya nyaman buat WFA seharian. Wi-Fi kencang, area indoor-nya estetik dengan aroma kopi sangrai yang semerbak. Baristanya juga ramah menjelaskan pilihan Specialty Beans & V60.”",
        testi2_role: "Desainer & Penikmat Kopi",
        testi3_quote: "“Akhir pekan ke sini bareng keluarga. Parkiran luas, musalanya bersih, dan anak-anak suka Matcha Latte & Red Velvet sambil lihat pemandangan bukit hijau. Suasananya beneran Where Coffee Meets Nature!”",
        testi3_role: "Wisatawan Akhir Pekan",
        loc_eyebrow: "Kunjungi Kami",
        loc_title: "Lokasi & Jam Operasional",
        loc_subtitle: "Hanya sekitar 35–45 menit dari pusat Kota Bogor menuju arah Ciampea – Pamijahan. Ikuti jalur menuju kawasan wisata alam Gunung Menir.",
        loc_addr_title: "Alamat Kedai",
        loc_hours_title: "Jam Buka",
        loc_weekdays: "Senin – Jumat",
        loc_weekends: "Sabtu – Minggu & Libur",
        loc_maps_btn: "Buka Petunjuk Arah di Google Maps",
        res_badge: "Reservasi Mudah & Cepat",
        res_title: "Reservasi Meja Pilihanmu",
        res_subtitle: "Isi detail kunjungan di bawah ini untuk langsung terhubung dengan tim kami melalui WhatsApp.",
        res_label_name: "Nama Lengkap *",
        res_ph_name: "Contoh: Dimas Pratama",
        res_label_guests: "Jumlah Pengunjung *",
        res_opt_2: "2 Orang (Pasangan / Santai)",
        res_opt_4: "3 – 4 Orang (Keluarga / Sahabat)",
        res_opt_8: "5 – 8 Orang (Grup Kecil)",
        res_opt_more: "Lebih dari 8 Orang (Rombongan)",
        res_label_date: "Tanggal Kedatangan *",
        res_label_time: "Perkiraan Jam *",
        res_label_area: "Pilihan Area Tempat Duduk *",
        res_area1_t: "Area Outdoor",
        res_area1_d: "Teras terbuka view bukit",
        res_area2_t: "Area Indoor Cozy",
        res_area2_d: "Hangat, Wi-Fi & stopkontak",
        res_label_notes: "Catatan Khusus (Opsional)",
        res_ph_notes: "Contoh: Minta meja dekat colokan atau kursi bayi",
        res_submit_btn: "Kirim Reservasi via WhatsApp",
        footer_desc: "Menyesap hangatnya kabut dan kopi lokal pilihan dari lereng Gunung Menir, Kabupaten Bogor. Ruang singgah terbaik untuk kembali menyatu dengan alam.",
        footer_nav_title: "Jelajahi",
        footer_nav_home: "Beranda",
        footer_nav_about: "Cerita & Filosofi",
        footer_nav_gallery: "Galeri Suasana",
        footer_contact_title: "Hubungi Kami",
        footer_social_title: "Ikuti @arunacoffee_id",
        footer_social_desc: "Dapatkan info jadwal live acoustic, panen kopi lokal, dan promo akhir pekan di Instagram & TikTok kami.",
        footer_tagline: "Diseduh dengan hangat di kaki Gunung Menir, Jawa Barat.",
        cart_title: "Daftar Pesanan",
        cart_note_label: "Nama Pemesan / No. Meja",
        cart_note_ph: "Contoh: Raka - Meja Outdoor 04",
        cart_total_label: "Estimasi Total",
        cart_checkout_btn: "Kirim Pesanan via WhatsApp",
        cart_pay_method: "Metode Pembayaran",
        pay_qris: "Scan QRIS",
        pay_cashier: "Bayar di Kasir",
        cart_order_btn: "Pesan & Lanjut Pembayaran",
        pay_customer_label: "Pemesan / Meja",
        pay_qris_desc: "Scan kode QR di atas menggunakan aplikasi e-wallet atau mobile banking Anda, lalu klik tombol konfirmasi di bawah.",
        pay_qris_confirm: "Saya Sudah Bayar via QRIS",
        pay_cashier_desc: "Pesanan Anda sudah otomatis masuk ke layar <strong>Kasir Aruna Coffee</strong>. Silakan sebutkan kode pesanan atau nama Anda di meja kasir untuk melakukan pembayaran tunai/debit.",
        pay_close_btn: "Tutup",
        pay_open_cashier: "Buka Halaman Kasir",
        nav_cashier: "Kasir",
        toast_order_sent: "Pesanan #{code} berhasil masuk ke Kasir!",
        toast_qris_paid: "Pembayaran QRIS untuk #{code} berhasil dikonfirmasi!",
        cart_empty_title: "Keranjang Masih Kosong",
        cart_empty_desc: "Silakan pilih minuman (Hot/Ice) atau Add On dari bagian Our Menu terlebih dahulu.",
        cart_per_item: "/ item",
        toast_added: '"{name}" ditambahkan ke pesanan',
        toast_addon_added: 'Add On "{name}" ditambahkan ke pesanan',
        toast_empty_cart: "Pilih minimal 1 menu terlebih dahulu ya!",
        toast_res_redirect: "Mengarahkan ke WhatsApp untuk konfirmasi reservasi..."
    },
    en: {
        nav_about: "About Us",
        nav_menu: "Our Menu",
        nav_facilities: "Ambience & Facilities",
        nav_gallery: "Gallery",
        nav_reservation: "Location & Booking",
        nav_book: "Book a Table",
        nav_book_now: "Book a Table Now",
        hero_title: 'Sip the Warm Mist &amp; <span class="italic text-gold-400 font-semibold">Authentic Gunung Menir Coffee</span>',
        hero_subtitle: '<em>Where Coffee Meets Nature</em>. Find serenity amidst lush trees and cool mountain breezes in Bogor. Every cup is crafted from handpicked local beans grown on the slopes of Gunung Menir.',
        hero_cta_menu: "View Our Menu",
        hero_cta_book: "Reserve a Spot",
        hero_stat_beans: "Local Select Beans",
        hero_stat_air: "Crisp Mountain Air",
        hero_stat_social: "Official IG & TikTok",
        about_quote: "“Where Coffee Meets Nature: where every cup blends warmly with the mist of Gunung Menir.”",
        about_eyebrow: "Our Story & Philosophy",
        about_title: "From the Fertile Slopes of Gunung Menir, Roasted to Soothe the Soul",
        about_p1: 'Guided by the spirit of <strong>“Where Coffee Meets Nature”</strong>, <strong>Aruna Coffee Gunung Menir</strong> is a peaceful sanctuary for anyone seeking a pause from the bustle of the city.',
        about_p2: 'We partner directly with local coffee farmers along the slopes of Gunung Menir and Mount Salak. From classic <em>Kopi Hitam Kampung</em> and <em>Manual Brew V60 &amp; Specialty Beans</em> to refreshing <em>Mocktail Coffee</em> and <em>Creamy Series</em>, every drink is brewed with heart.',
        about_pillar1_t: "Local Red-Cherry Harvest",
        about_pillar1_d: "Fair partnerships with local coffee growers on Gunung Menir.",
        about_pillar2_t: "Artisan Roasting",
        about_pillar2_d: "Freshly roasted weekly to bring out the finest flavor notes.",
        about_pillar3_t: "Misty Nature Ambience",
        about_pillar3_d: "Surrounded by lush greenery and scenic limestone hills.",
        menu_subtitle: 'Choose your drink category, select an available <strong>Hot</strong> or <strong>Ice</strong> option, and customize with <strong>Add Ons</strong>. Prices are listed in Thousand Rupiah (K).',
        filter_all: "All Menu",
        addon_subtitle: "Elevate your cup with our signature add-ons",
        addon_hint: "Click to add to your order",
        menu_banner_title: "Want to Order Faster Without Queuing?",
        menu_banner_desc: "Select your favorite Hot/Ice drinks and Add Ons above, then send your order list directly to the Aruna Coffee barista via WhatsApp.",
        menu_banner_btn: "View Order List",
        card_variant: "Option",
        card_add: "Add",
        fac_eyebrow: "Comfort & Experience",
        fac_title: "A Cozy Sanctuary Embraced by Gunung Menir Nature",
        fac_subtitle: "Thoughtfully designed in harmony with the mountain landscape, ideal for Work From Nature (WFA), family gatherings, or a relaxing weekend escape.",
        fac1_t: "Mountain-View Outdoor Deck",
        fac1_d: "Open wooden terrace overlooking rolling green hills and the soothing afternoon mist of Gunung Menir.",
        fac2_t: "Cozy Indoor & High-Speed Wi-Fi",
        fac2_d: "Warm timber-accented indoor space equipped with ample power outlets and stable Wi-Fi for remote work.",
        fac3_t: "Clean & Peaceful Prayer Room",
        fac3_d: "Well-maintained Musala complete with separate ablution facilities and clean prayer garments.",
        fac4_t: "Spacious & Secure Parking",
        fac4_d: "Generous parking area accommodating motorcycles, family cars, and weekend cycling or touring groups.",
        fac5_t: "Natural Aesthetic Photo Spots",
        fac5_d: "Every corner blends rustic-tropical charm with mountain mist, fern gardens, and golden sunset light.",
        fac6_t: "Weekend Live Acoustic",
        fac6_d: "Soulful acoustic performances every Saturday & Sunday afternoon to accompany your warm cup in the cool breeze.",
        gal_eyebrow: "Captured Moments",
        gal_title: "Aruna Ambience Gallery",
        gal_subtitle: "Click any photo to take a closer look at our cozy corners, freshly brewed cups, and Gunung Menir scenery.",
        gal1_tag: "Main Terrace",
        gal1_title: "Warm Morning on the Misty Deck",
        gal2_title: "Barista Pouring Craft",
        gal3_title: "Warm Wooden Indoor Corner",
        gal4_title: "Dusk Companions Over Coffee",
        testi_eyebrow: "Guest Stories",
        testi_title: "Warm Words from Our Visitors",
        testi1_quote: "“Best hidden gem around Gunung Menir! Arrived at 4 PM just as the mist rolled in, ordered Es Kopi Aruna and Sunset Berry Americano. Super refreshing and wonderfully cool air.”",
        testi1_role: "Visitor from Bogor City",
        testi2_quote: "“Such a comfortable spot to work from nature all day. Fast Wi-Fi, aesthetic indoor area filled with roasted coffee aroma, and friendly baristas who gladly explain their Specialty Beans & V60.”",
        testi2_role: "Designer & Coffee Enthusiast",
        testi3_quote: "“Came here on the weekend with family. Spacious parking, spotless prayer room, and the kids loved the Matcha Latte & Red Velvet while enjoying the green hill view. Truly Where Coffee Meets Nature!”",
        testi3_role: "Weekend Traveler",
        loc_eyebrow: "Visit Us",
        loc_title: "Location & Opening Hours",
        loc_subtitle: "Only 35–45 minutes from downtown Bogor via Ciampea – Pamijahan. Follow the scenic route toward Gunung Menir nature tourism area.",
        loc_addr_title: "Coffee Shop Address",
        loc_hours_title: "Opening Hours",
        loc_weekdays: "Monday – Friday",
        loc_weekends: "Saturday – Sunday & Holidays",
        loc_maps_btn: "Get Directions on Google Maps",
        res_badge: "Quick & Easy Booking",
        res_title: "Reserve Your Preferred Table",
        res_subtitle: "Fill in your visit details below to connect directly with our team via WhatsApp.",
        res_label_name: "Full Name *",
        res_ph_name: "e.g., Dimas Pratama",
        res_label_guests: "Number of Guests *",
        res_opt_2: "2 Guests (Couple / Casual)",
        res_opt_4: "3 – 4 Guests (Family / Friends)",
        res_opt_8: "5 – 8 Guests (Small Group)",
        res_opt_more: "More than 8 Guests (Large Group)",
        res_label_date: "Visit Date *",
        res_label_time: "Estimated Time *",
        res_label_area: "Preferred Seating Area *",
        res_area1_t: "Outdoor Area",
        res_area1_d: "Open deck with hill view",
        res_area2_t: "Cozy Indoor Area",
        res_area2_d: "Warm, Wi-Fi & power outlets",
        res_label_notes: "Special Notes (Optional)",
        res_ph_notes: "e.g., Table near power outlet or baby chair",
        res_submit_btn: "Send Reservation via WhatsApp",
        footer_desc: "Sipping warm mist and handpicked local coffee from the slopes of Gunung Menir, Bogor Regency. Your peaceful retreat to reconnect with nature.",
        footer_nav_title: "Explore",
        footer_nav_home: "Home",
        footer_nav_about: "Story & Philosophy",
        footer_nav_gallery: "Ambience Gallery",
        footer_contact_title: "Contact Us",
        footer_social_title: "Follow @arunacoffee_id",
        footer_social_desc: "Stay updated on weekend live acoustic schedules, local coffee harvests, and special promos on Instagram & TikTok.",
        footer_tagline: "Warmly brewed at the foothills of Gunung Menir, West Java.",
        cart_title: "Order List",
        cart_note_label: "Guest Name / Table No.",
        cart_note_ph: "e.g., Raka - Outdoor Table 04",
        cart_total_label: "Estimated Total",
        cart_checkout_btn: "Send Order via WhatsApp",
        cart_pay_method: "Payment Method",
        pay_qris: "Scan QRIS",
        pay_cashier: "Pay at Cashier",
        cart_order_btn: "Order & Proceed to Payment",
        pay_customer_label: "Guest / Table",
        pay_qris_desc: "Scan the QR code above using your e-wallet or mobile banking app, then click the confirmation button below.",
        pay_qris_confirm: "I Have Paid via QRIS",
        pay_cashier_desc: "Your order has been automatically sent to the <strong>Aruna Coffee Cashier</strong> screen. Please mention your order code or name at the counter for cash/card payment.",
        pay_close_btn: "Close",
        pay_open_cashier: "Open Cashier Page",
        nav_cashier: "Cashier",
        toast_order_sent: "Order #{code} sent to Cashier!",
        toast_qris_paid: "QRIS payment for #{code} confirmed!",
        cart_empty_title: "Your Cart is Empty",
        cart_empty_desc: "Please select drinks (Hot/Ice) or Add Ons from Our Menu section first.",
        cart_per_item: "/ item",
        toast_added: '"{name}" added to your order',
        toast_addon_added: 'Add On "{name}" added to your order',
        toast_empty_cart: "Please select at least 1 menu item first!",
        toast_res_redirect: "Redirecting to WhatsApp for booking confirmation..."
    }
};

// Data Menu Lengkap 100% Sesuai Buku Menu Resmi Aruna Coffee (Harga dalam Rupiah)
const defaultMenuItems = [
    // === CREAMY SERIES ===
    { id: 1, name: "Es Kopi Aruna", category: "creamy", categoryLabel: "Creamy Series", hotPrice: null, icePrice: 22000, badge: { id: "Best Seller", en: "Best Seller" }, badgeColor: "bg-olive-700 text-cream-50", description: { id: "Es Kopi Susu Gula Aren Creamy (Palm Sugar Latte).", en: "Creamy Iced Palm Sugar Milk Coffee (Palm Sugar Latte)." }, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Salted Caramel Latte", category: "creamy", categoryLabel: "Creamy Series", hotPrice: 25000, icePrice: 28000, badge: null, badgeColor: "", description: { id: "Kopi Susu Creamy dengan Syrup Caramel.", en: "Creamy Milk Coffee infused with Salted Caramel Syrup." }, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Butterscotch Latte", category: "creamy", categoryLabel: "Creamy Series", hotPrice: 25000, icePrice: 28000, badge: { id: "Favorit", en: "Favorite" }, badgeColor: "bg-terracotta-500 text-cream-50", description: { id: "Kopi Susu Creamy dengan Syrup Butterscotch.", en: "Creamy Milk Coffee infused with rich Butterscotch Syrup." }, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Hazelnut Latte", category: "creamy", categoryLabel: "Creamy Series", hotPrice: 25000, icePrice: 28000, badge: null, badgeColor: "", description: { id: "Kopi Susu Creamy dengan Syrup Hazelnut.", en: "Creamy Milk Coffee infused with roasted Hazelnut Syrup." }, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80" },

    // === MANUAL BREW ===
    { id: 5, name: "V60", category: "manual", categoryLabel: "Manual Brew", hotPrice: 30000, icePrice: null, badge: { id: "Manual Brew", en: "Manual Brew" }, badgeColor: "bg-olive-700 text-cream-50", description: { id: "Seduhan manual pour-over hangat untuk menonjolkan karakter alami biji kopi pilihan.", en: "Warm pour-over manual brew highlighting the clean, natural character of select beans." }, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Japanese Iced Coffee", category: "manual", categoryLabel: "Manual Brew", hotPrice: null, icePrice: 35000, badge: null, badgeColor: "", description: { id: "Seduhan manual langsung di atas es batu yang menyegarkan dengan aroma floral & fruity cerah.", en: "Flash-chilled manual brew dripped directly over ice for bright floral & fruity aromatics." }, image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80" },
    { id: 7, name: "Specialty Beans", category: "manual", categoryLabel: "Manual Brew", hotPrice: 45000, icePrice: 50000, badge: { id: "Rekomendasi Barista", en: "Barista's Pick" }, badgeColor: "bg-coffee-900 text-gold-400", description: { id: "Pilihan biji kopi single-origin specialty terbaik dengan profil rasa unik dan kompleks.", en: "Curated single-origin specialty coffee beans offering unique and complex tasting notes." }, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80" },
    { id: 8, name: "Kopi Hitam Kampung", category: "manual", categoryLabel: "Manual Brew", hotPrice: 13000, icePrice: null, badge: null, badgeColor: "", description: { id: "Kopi Hitam Tubruk.", en: "Traditional Indonesian Black Tubruk Coffee." }, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80" },
    { id: 9, name: "Kopi Susu Kampung", category: "manual", categoryLabel: "Manual Brew", hotPrice: 15000, icePrice: null, badge: null, badgeColor: "", description: { id: "Kopi Tubruk dengan Tambahan Susu Kental Manis.", en: "Traditional Tubruk Coffee sweetened with Condensed Milk." }, image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80" },

    // === MOCKTAIL COFFEE ===
    { id: 10, name: "Americano Lemonade", category: "mocktail", categoryLabel: "Mocktail Coffee", hotPrice: null, icePrice: 27000, badge: { id: "Segar", en: "Refreshing" }, badgeColor: "bg-olive-700 text-cream-50", description: { id: "Americano dengan lemon syrup.", en: "Chilled Americano blended with zesty lemon syrup." }, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80" },
    { id: 11, name: "Sunset Berry Americano", category: "mocktail", categoryLabel: "Mocktail Coffee", hotPrice: null, icePrice: 30000, badge: { id: "Signature", en: "Signature" }, badgeColor: "bg-terracotta-500 text-cream-50", description: { id: "Espresso, soda, strawberry, lemon.", en: "Sparkling blend of espresso, soda, strawberry, and lemon." }, image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80" },
    { id: 12, name: "Tropical Sunset Americano", category: "mocktail", categoryLabel: "Mocktail Coffee", hotPrice: null, icePrice: 30000, badge: null, badgeColor: "", description: { id: "Espresso, soda, calamansi, pineapple.", en: "Tropical fizz of espresso, soda, calamansi, and pineapple." }, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80" },

    // === ESPRESSO BASED ===
    { id: 13, name: "Americano", category: "espresso", categoryLabel: "Espresso Based", hotPrice: 23000, icePrice: 25000, badge: null, badgeColor: "", description: { id: "Ekstraksi double shot espresso murni dengan air mineral.", en: "Pure double-shot espresso extracted with crisp mineral water." }, image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80" },
    { id: 14, name: "Latte", category: "espresso", categoryLabel: "Espresso Based", hotPrice: 22000, icePrice: 24000, badge: null, badgeColor: "", description: { id: "Espresso lembut berpadu susu segar yang creamy dan seimbang.", en: "Smooth espresso balanced with velvety fresh steamed or chilled milk." }, image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80" },
    { id: 15, name: "Cappuccino", category: "espresso", categoryLabel: "Espresso Based", hotPrice: 23000, icePrice: 25000, badge: null, badgeColor: "", description: { id: "Keseimbangan klasik espresso rich dengan lapisan busa susu tebal yang halus.", en: "Classic harmony of rich espresso topped with silky micro-foam milk." }, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80" },

    // === NON COFFEE ===
    { id: 16, name: "Matcha Latte", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 24000, icePrice: 26000, badge: { id: "Favorit", en: "Favorite" }, badgeColor: "bg-olive-700 text-cream-50", description: { id: "Bubuk green tea matcha pilihan berpadu susu segar yang lembut.", en: "Select Japanese-style matcha green tea whisked with creamy fresh milk." }, image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80" },
    { id: 17, name: "Chocolate", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 24000, icePrice: 26000, badge: null, badgeColor: "", description: { id: "Minuman cokelat pekat klasik yang hangat di hati maupun segar saat dingin.", en: "Rich classic cocoa drink, comforting when served hot and refreshing over ice." }, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80" },
    { id: 18, name: "Red Velvet", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 24000, icePrice: 26000, badge: null, badgeColor: "", description: { id: "Perpaduan rasa red velvet creamy dan manis lembut yang memanjakan lidah.", en: "Smooth, velvety red velvet creaminess with a gentle sweet finish." }, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80" },
    { id: 19, name: "Taro Latte", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 24000, icePrice: 26000, badge: null, badgeColor: "", description: { id: "Aroma talas ungu manis alami berpadu susu creamy yang menenangkan.", en: "Sweet earthy purple taro blended with creamy fresh milk." }, image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80" },
    { id: 20, name: "Lemongrass Tea", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 15000, icePrice: 18000, badge: null, badgeColor: "", description: { id: "Seduhan teh aromatik dengan wangi serai segar khas pegunungan.", en: "Aromatic brewed tea infused with fresh mountain lemongrass." }, image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=600&q=80" },
    { id: 21, name: "Lemon Tea", category: "non-coffee", categoryLabel: "Non Coffee", hotPrice: 15000, icePrice: 18000, badge: null, badgeColor: "", description: { id: "Teh pilihan dengan perasan lemon segar yang menyegarkan suasana.", en: "Select black tea infused with freshly squeezed lemon." }, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80" }
];

let menuItems = [...defaultMenuItems];

function applySiteContentOverrides() {
    try {
        const raw = localStorage.getItem(STORAGE_CONTENT_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);

        if (Array.isArray(data.menu) && data.menu.length > 0) {
            menuItems = data.menu;
        } else {
            menuItems = [...defaultMenuItems];
        }

        if (data.hero) {
            if (data.hero.titleId) i18nDict.id.hero_title = data.hero.titleId;
            if (data.hero.subtitleId) i18nDict.id.hero_subtitle = data.hero.subtitleId;
            if (data.hero.titleEn) i18nDict.en.hero_title = data.hero.titleEn;
            if (data.hero.subtitleEn) i18nDict.en.hero_subtitle = data.hero.subtitleEn;
            const heroImg = document.getElementById('hero-img');
            if (heroImg && data.hero.imageUrl) heroImg.src = data.hero.imageUrl;
            const beansVal = document.getElementById('hero-stat-beans-val');
            if (beansVal && data.hero.statBeans) beansVal.textContent = data.hero.statBeans;
            const airVal = document.getElementById('hero-stat-air-val');
            if (airVal && data.hero.statAir) airVal.textContent = data.hero.statAir;
            const socialVal = document.getElementById('hero-stat-social-val');
            if (socialVal && data.hero.socialHandle) socialVal.textContent = data.hero.socialHandle;
        }

        if (data.about) {
            if (data.about.quoteId) i18nDict.id.about_quote = data.about.quoteId;
            if (data.about.titleId) i18nDict.id.about_title = data.about.titleId;
            if (data.about.p1Id) i18nDict.id.about_p1 = data.about.p1Id;
            if (data.about.p2Id) i18nDict.id.about_p2 = data.about.p2Id;
            const aboutImg1 = document.getElementById('about-img-1');
            if (aboutImg1 && data.about.image1Url) aboutImg1.src = data.about.image1Url;
            const aboutImg2 = document.getElementById('about-img-2');
            if (aboutImg2 && data.about.image2Url) aboutImg2.src = data.about.image2Url;
        }

        if (Array.isArray(data.gallery) && data.gallery.length > 0) {
            data.gallery.forEach((item, index) => {
                if (!item) return;
                const galImg = document.getElementById(`gal-img-${index}`);
                if (galImg && item.src) galImg.src = item.src;
                if (galleryItems[index]) {
                    if (item.src) galleryItems[index].src = item.src;
                    if (item.titleId) {
                        galleryItems[index].title.id = item.titleId;
                        i18nDict.id[`gal${index + 1}_title`] = item.titleId;
                    }
                    if (item.descId) galleryItems[index].desc.id = item.descId;
                }
                if (index === 0 && item.tagId) {
                    i18nDict.id.gal1_tag = item.tagId;
                }
            });
        }

        if (data.location) {
            const addrEl = document.getElementById('loc-address');
            if (addrEl && data.location.address) addrEl.textContent = data.location.address;
            const wdEl = document.getElementById('loc-weekdays-hours');
            if (wdEl && data.location.weekdaysHours) wdEl.textContent = data.location.weekdaysHours;
            const weEl = document.getElementById('loc-weekend-hours');
            if (weEl && data.location.weekendHours) weEl.textContent = data.location.weekendHours;
            const mapsEl = document.getElementById('loc-maps-link');
            if (mapsEl && data.location.mapsUrl) mapsEl.href = data.location.mapsUrl;
            if (data.location.whatsappNumber) WHATSAPP_NUMBER = data.location.whatsappNumber.replace(/\D/g, '');
        }

        setLanguage(currentLang);
    } catch (err) {
        console.warn('Gagal memuat konten kustom:', err);
    }
}

// Data Add On Resmi Aruna Coffee
const addOnItems = [
    { id: 101, name: "Extra Shot", price: 5000, desc: { id: "Tambahan 1 shot espresso", en: "Additional 1 shot of espresso" } },
    { id: 102, name: "Full Arabica", price: 7000, desc: { id: "Upgrade biji kopi 100% Arabika", en: "Upgrade to 100% Arabica beans" } },
    { id: 103, name: "Split Ice", price: 3000, desc: { id: "Pemisahan es batu dalam cup terpisah", en: "Ice cubes served in a separate cup" } }
];

// Data Galeri Suasana Bilingual (ID & EN)
let galleryItems = [
    { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85", title: { id: "Hangatnya Pagi di Teras Kabut", en: "Warm Morning on the Misty Deck" }, desc: { id: "Teras outdoor utama menghadap langsung ke lembah hijau Gunung Menir saat kabut pagi perlahan turun.", en: "Main outdoor terrace overlooking the lush green valley of Gunung Menir as morning mist gently rolls in." } },
    { src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=85", title: { id: "Seni Tuang Barista", en: "Barista Pouring Craft" }, desc: { id: "Setiap cangkir Espresso Based & Creamy Series diracik penuh ketelitian menggunakan biji kopi pilihan.", en: "Every cup of Espresso Based & Creamy Series is crafted with precision using handpicked coffee beans." } },
    { src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85", title: { id: "Sudut Indoor Kayu", en: "Warm Wooden Indoor Corner" }, desc: { id: "Suasana hangat beraksen kayu alami yang nyaman untuk berbincang maupun bekerja remote.", en: "Warm natural wood-accented interior ideal for casual conversations or remote work." } },
    { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85", title: { id: "Teman Bercengkerama di Kala Senja", en: "Dusk Companions Over Coffee" }, desc: { id: "Nikmati Es Kopi Aruna dan racikan segar lainnya ditemani udara sejuk 21°C Gunung Menir.", en: "Enjoy Es Kopi Aruna and other refreshing brews accompanied by the cool 21°C air of Gunung Menir." } }
];

const selectedVariants = {};
const STORAGE_ORDERS_KEY = 'aruna_pos_orders_v1';
const STORAGE_SEQ_KEY = 'aruna_pos_seq_v1';

let cart = [];
let cashierOrders = JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY) || '[]');
let orderSequence = parseInt(localStorage.getItem(STORAGE_SEQ_KEY) || '1', 10);
let activePaymentOrderId = null;

function saveOrdersToStorage() {
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(cashierOrders));
    localStorage.setItem(STORAGE_SEQ_KEY, String(orderSequence));
}

function syncOrdersFromStorage() {
    cashierOrders = JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY) || '[]');
    orderSequence = parseInt(localStorage.getItem(STORAGE_SEQ_KEY) || '1', 10);
    updateCashierBadge();
}

window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_ORDERS_KEY || e.key === STORAGE_SEQ_KEY) {
        syncOrdersFromStorage();
    }
    if (e.key === STORAGE_CONTENT_KEY) {
        applySiteContentOverrides();
    }
});

function safeCreateIcons() {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
}

function formatRupiah(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

function formatK(amount) {
    return (amount / 1000) + 'K';
}

function setLanguage(lang) {
    if (!i18nDict[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const btnId = document.getElementById('lang-btn-id');
    const btnEn = document.getElementById('lang-btn-en');
    if (btnId && btnEn) {
        if (lang === 'id') {
            btnId.className = "px-2.5 py-1 rounded-full bg-olive-700 text-cream-50 transition-all";
            btnEn.className = "px-2.5 py-1 rounded-full text-cream-200/75 hover:text-cream-50 transition-all";
        } else {
            btnEn.className = "px-2.5 py-1 rounded-full bg-olive-700 text-cream-50 transition-all";
            btnId.className = "px-2.5 py-1 rounded-full text-cream-200/75 hover:text-cream-50 transition-all";
        }
    }

    const dict = i18nDict[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) {
            el.setAttribute('placeholder', dict[key]);
        }
    });

    const activeCategory = document.querySelector('.menu-filter-btn.active')?.dataset.category || 'semua';
    renderMenu(activeCategory);
    renderAddOns();
    updateCartUI();
}

function filterMenu(category) {
    document.querySelectorAll('.menu-filter-btn').forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('active', 'bg-olive-700', 'text-cream-50', 'shadow-md');
            btn.classList.remove('bg-cream-200', 'text-coffee-900', 'hover:bg-cream-300');
        } else {
            btn.classList.remove('active', 'bg-olive-700', 'text-cream-50', 'shadow-md');
            btn.classList.add('bg-cream-200', 'text-coffee-900', 'hover:bg-cream-300');
        }
    });
    renderMenu(category);
}

function selectVariant(itemId, variant) {
    selectedVariants[itemId] = variant;
    const activeCategory = document.querySelector('.menu-filter-btn.active')?.dataset.category || 'semua';
    renderMenu(activeCategory);
}

function renderAddOns() {
    const addonGrid = document.getElementById('addon-grid');
    const addLabel = i18nDict[currentLang].card_add;
    addonGrid.innerHTML = addOnItems.map(addon => `
        <div class="p-4 rounded-2xl bg-cream-100 border border-cream-300 flex items-center justify-between gap-3 hover:border-olive-700 transition-all">
            <div>
                <div class="flex items-center gap-2">
                    <h4 class="font-serif text-lg font-bold text-coffee-900">${addon.name}</h4>
                    <span class="px-2.5 py-0.5 rounded-full bg-olive-700/15 text-olive-800 text-xs font-bold">+${formatK(addon.price)}</span>
                </div>
                <p class="text-xs text-coffee-600 mt-0.5">${addon.desc[currentLang]}</p>
            </div>
            <button onclick="addAddOnToCart(${addon.id})" class="px-3.5 py-2 rounded-full bg-olive-700 hover:bg-olive-800 text-cream-50 text-xs font-semibold transition-all shrink-0 flex items-center gap-1 active:scale-95">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                <span>${addLabel}</span>
            </button>
        </div>
    `).join('');
}

function renderMenu(category = 'semua') {
    const grid = document.getElementById('menu-grid');
    const addonSection = document.getElementById('addon-section');
    const dict = i18nDict[currentLang];

    if (category === 'addon') {
        grid.innerHTML = addOnItems.map(addon => `
            <div class="rounded-3xl bg-cream-50 border border-cream-300 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                    <span class="inline-block px-3 py-1 rounded-full bg-olive-700/15 text-olive-800 text-xs font-bold mb-3">Add On</span>
                    <h3 class="font-serif text-2xl font-bold text-coffee-900">${addon.name}</h3>
                    <p class="text-sm text-coffee-700 mt-2">${addon.desc[currentLang]}</p>
                </div>
                <div class="pt-5 mt-5 border-t border-cream-200 flex items-center justify-between">
                    <span class="font-serif text-2xl font-bold text-olive-700">${formatK(addon.price)} <span class="text-xs font-sans font-normal text-coffee-600">(${formatRupiah(addon.price)})</span></span>
                    <button onclick="addAddOnToCart(${addon.id})" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-olive-700 hover:bg-olive-800 text-cream-50 text-xs font-semibold transition-all active:scale-95">
                        <i data-lucide="plus" class="w-4 h-4"></i>
                        <span>${dict.card_add}</span>
                    </button>
                </div>
            </div>
        `).join('');
        addonSection.classList.add('hidden');
        safeCreateIcons();
        return;
    }

    addonSection.classList.remove('hidden');
    const filtered = category === 'semua' ? menuItems : menuItems.filter(item => item.category === category);

    grid.innerHTML = filtered.map(item => {
        const hasHot = item.hotPrice !== null;
        const hasIce = item.icePrice !== null;
        const currentVariant = selectedVariants[item.id] || (hasHot ? 'Hot' : 'Ice');
        const activePrice = currentVariant === 'Hot' ? item.hotPrice : item.icePrice;
        const badgeText = item.badge ? item.badge[currentLang] : "";

        return `
        <div class="rounded-3xl bg-cream-50 border border-cream-300/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
                <div class="relative h-48 overflow-hidden">
                    <img src="${item.image}" onerror="this.onerror=null;this.src='https://placehold.co/600x400/5C7333/FDFAE6?text=${encodeURIComponent(item.name)}';" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-coffee-950/75 backdrop-blur-sm text-cream-50 text-[11px] font-semibold">${item.categoryLabel}</span>
                    ${badgeText ? `<span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow ${item.badgeColor}">${badgeText}</span>` : ''}
                </div>
                <div class="p-5 pb-3">
                    <h3 class="font-serif text-xl sm:text-2xl font-bold text-coffee-900 leading-snug">${item.name}</h3>
                    <p class="text-xs sm:text-sm text-coffee-700 leading-relaxed mt-1.5 min-h-[2.5rem]">${item.description[currentLang]}</p>
                </div>
            </div>
            
            <div class="px-5 pb-5 pt-3 border-t border-cream-200 space-y-3.5">
                <div class="grid grid-cols-2 gap-2">
                    <button type="button" ${!hasHot ? 'disabled' : `onclick="selectVariant(${item.id}, 'Hot')"`} class="py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${!hasHot ? 'bg-cream-200/40 border-cream-200 text-coffee-600/40 cursor-not-allowed' : currentVariant === 'Hot' ? 'bg-olive-700 border-olive-700 text-cream-50 shadow-sm' : 'bg-cream-100 border-cream-300 text-coffee-800 hover:border-olive-700'}">
                        <span class="flex items-center gap-1"><i data-lucide="flame" class="w-3.5 h-3.5"></i><span>Hot</span></span>
                        <span class="font-bold">${hasHot ? formatK(item.hotPrice) : '-'}</span>
                    </button>
                    <button type="button" ${!hasIce ? 'disabled' : `onclick="selectVariant(${item.id}, 'Ice')"`} class="py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${!hasIce ? 'bg-cream-200/40 border-cream-200 text-coffee-600/40 cursor-not-allowed' : currentVariant === 'Ice' ? 'bg-olive-700 border-olive-700 text-cream-50 shadow-sm' : 'bg-cream-100 border-cream-300 text-coffee-800 hover:border-olive-700'}">
                        <span class="flex items-center gap-1"><i data-lucide="snowflake" class="w-3.5 h-3.5"></i><span>Ice</span></span>
                        <span class="font-bold">${hasIce ? formatK(item.icePrice) : '-'}</span>
                    </button>
                </div>

                <div class="flex items-center justify-between pt-1">
                    <div>
                        <span class="text-[11px] uppercase tracking-wider text-coffee-600 block">${dict.card_variant}: <strong>${currentVariant}</strong></span>
                        <span class="font-serif text-xl font-bold text-olive-800">${formatRupiah(activePrice)}</span>
                    </div>
                    <button onclick="addToCart(${item.id})" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-coffee-900 hover:bg-olive-700 text-cream-50 text-xs font-semibold transition-all active:scale-95 shadow-sm">
                        <i data-lucide="plus" class="w-4 h-4"></i>
                        <span>${dict.card_add}</span>
                    </button>
                </div>
            </div>
        </div>
        `;
    }).join('');

    safeCreateIcons();
}

function toggleCartDrawer() {
    document.getElementById('cart-drawer').classList.toggle('hidden');
}

function addToCart(itemId) {
    const product = menuItems.find(m => m.id === itemId);
    if (!product) return;

    const variant = selectedVariants[itemId] || (product.hotPrice !== null ? 'Hot' : 'Ice');
    const price = variant === 'Hot' ? product.hotPrice : product.icePrice;
    if (price === null) return;

    const cartKey = `menu-${itemId}-${variant}`;
    const existing = cart.find(c => c.cartKey === cartKey);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ cartKey, id: product.id, name: `${product.name} (${variant})`, price, qty: 1 });
    }

    updateCartUI();
    showToast(i18nDict[currentLang].toast_added.replace('{name}', `${product.name} (${variant})`));
}

function addAddOnToCart(addonId) {
    const addon = addOnItems.find(a => a.id === addonId);
    if (!addon) return;

    const cartKey = `addon-${addonId}`;
    const existing = cart.find(c => c.cartKey === cartKey);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ cartKey, id: addon.id, name: `Add On: ${addon.name}`, price: addon.price, qty: 1 });
    }

    updateCartUI();
    showToast(i18nDict[currentLang].toast_addon_added.replace('{name}', addon.name));
}

function updateCartQty(cartKey, delta) {
    const index = cart.findIndex(c => c.cartKey === cartKey);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total-price');
    const badgeEl = document.getElementById('cart-badge');
    const bannerCountEl = document.getElementById('banner-cart-count');
    const dict = i18nDict[currentLang];

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    if (totalQty > 0) {
        badgeEl.textContent = totalQty;
        badgeEl.classList.remove('hidden');
    } else {
        badgeEl.classList.add('hidden');
    }
    if (bannerCountEl) bannerCountEl.textContent = totalQty;
    totalEl.textContent = formatRupiah(totalPrice);

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4 text-coffee-600">
                <div class="w-16 h-16 rounded-full bg-cream-200 flex items-center justify-center mb-4 text-coffee-700"><i data-lucide="coffee" class="w-8 h-8"></i></div>
                <p class="font-serif text-xl font-bold text-coffee-900">${dict.cart_empty_title}</p>
                <p class="text-xs mt-1 max-w-xs">${dict.cart_empty_desc}</p>
            </div>
        `;
    } else {
        container.innerHTML = cart.map(item => `
            <div class="p-4 rounded-2xl bg-cream-100 border border-cream-300 flex items-center justify-between gap-3">
                <div class="min-w-0">
                    <h4 class="font-semibold text-sm text-coffee-900 truncate">${item.name}</h4>
                    <p class="text-xs text-olive-800 font-bold mt-0.5">${formatRupiah(item.price)} <span class="font-normal text-coffee-600">${dict.cart_per_item}</span></p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <button onclick="updateCartQty('${item.cartKey}', -1)" aria-label="Kurangi" class="w-7 h-7 rounded-full bg-cream-200 hover:bg-cream-300 text-coffee-900 flex items-center justify-center font-bold transition">-</button>
                    <span class="w-6 text-center text-sm font-bold text-coffee-900">${item.qty}</span>
                    <button onclick="updateCartQty('${item.cartKey}', 1)" aria-label="Tambah" class="w-7 h-7 rounded-full bg-olive-700 hover:bg-olive-800 text-cream-50 flex items-center justify-center font-bold transition">+</button>
                </div>
            </div>
        `).join('');
    }
    safeCreateIcons();
}

function checkoutViaWhatsApp() {
    const dict = i18nDict[currentLang];
    if (cart.length === 0) {
        showToast(dict.toast_empty_cart);
        return;
    }

    const note = document.getElementById('cart-table-note').value.trim() || (currentLang === 'en' ? "Not specified" : "Belum diisi");
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    let message = currentLang === 'en'
        ? `Hello *Aruna Coffee Gunung Menir*! I would like to order the following items:\n\n`
        : `Halo *Aruna Coffee Gunung Menir*! Saya ingin memesan menu berikut:\n\n`;

    cart.forEach((item, idx) => {
        message += `${idx + 1}. ${item.name} (${item.qty}x) - ${formatRupiah(item.price * item.qty)}\n`;
    });

    if (currentLang === 'en') {
        message += `\n*Estimated Total:* ${formatRupiah(totalPrice)}\n*Guest Name / Table No.:* ${note}\n\nThank you!`;
    } else {
        message += `\n*Estimasi Total:* ${formatRupiah(totalPrice)}\n*Nama / No. Meja:* ${note}\n\nTerima kasih!`;
    }

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
}

function submitCustomerOrder() {
    const dict = i18nDict[currentLang];
    if (cart.length === 0) {
        showToast(dict.toast_empty_cart);
        return;
    }

    const customerInput = document.getElementById('cart-table-note').value.trim();
    const customerName = customerInput || (currentLang === 'en' ? `Guest #${orderSequence}` : `Pelanggan #${orderSequence}`);
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked')?.value || 'QRIS';
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const orderCode = `ARN-${String(orderSequence).padStart(3, '0')}`;
    orderSequence += 1;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    const newOrder = {
        id: Date.now(),
        code: orderCode,
        customer: customerName,
        items: cart.map(item => ({ ...item })),
        total: totalAmount,
        method: paymentMethod,
        status: 'unpaid',
        time: timeStr
    };

    cashierOrders.unshift(newOrder);
    activePaymentOrderId = newOrder.id;
    saveOrdersToStorage();

    cart = [];
    document.getElementById('cart-table-note').value = '';
    updateCartUI();
    updateCashierBadge();

    document.getElementById('cart-drawer').classList.add('hidden');
    openPaymentModal(newOrder);
    showToast(dict.toast_order_sent.replace('{code}', orderCode));
}

function openPaymentModal(order) {
    const dict = i18nDict[currentLang];
    activePaymentOrderId = order.id;

    document.getElementById('pay-modal-code').textContent = `ORDER #${order.code}`;
    document.getElementById('pay-modal-customer').textContent = order.customer;
    document.getElementById('pay-modal-total').textContent = formatRupiah(order.total);

    const qrisBox = document.getElementById('pay-qris-box');
    const cashierBox = document.getElementById('pay-cashier-box');
    const titleEl = document.getElementById('pay-modal-title');

    if (order.method === 'QRIS') {
        titleEl.textContent = dict.pay_qris;
        qrisBox.classList.remove('hidden');
        cashierBox.classList.add('hidden');
    } else {
        titleEl.textContent = dict.pay_cashier;
        qrisBox.classList.add('hidden');
        cashierBox.classList.remove('hidden');
    }

    const modal = document.getElementById('payment-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    safeCreateIcons();
}

function closePaymentModal() {
    const modal = document.getElementById('payment-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function confirmCustomerQRIS() {
    syncOrdersFromStorage();
    const order = cashierOrders.find(o => o.id === activePaymentOrderId);
    if (order) {
        order.status = 'paid';
        saveOrdersToStorage();
        updateCashierBadge();
        showToast(i18nDict[currentLang].toast_qris_paid.replace('{code}', order.code));
    }
    closePaymentModal();
}

function updateCashierBadge() {
    const badge = document.getElementById('cashier-badge');
    const activeCount = cashierOrders.filter(o => o.status !== 'done').length;
    if (badge) {
        if (activeCount > 0) {
            badge.textContent = activeCount;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
}

function handleReservationSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('res-name').value.trim();
    const guests = document.getElementById('res-guests').value;
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const area = document.querySelector('input[name="res-area"]:checked').value;
    const notes = document.getElementById('res-notes').value.trim() || "-";

    const message = currentLang === 'en'
        ? `Hello *Aruna Coffee Gunung Menir*, I would like to make a *Table Reservation*:\n\n• *Name:* ${name}\n• *Date:* ${date}\n• *Time:* ${time} WIB\n• *Guests:* ${guests}\n• *Preferred Area:* ${area}\n• *Notes:* ${notes}\n\nPlease confirm availability. Thank you!`
        : `Halo *Aruna Coffee Gunung Menir*, saya ingin melakukan *Reservasi Meja*:\n\n• *Nama:* ${name}\n• *Tanggal:* ${date}\n• *Jam:* ${time} WIB\n• *Jumlah Orang:* ${guests}\n• *Pilihan Area:* ${area}\n• *Catatan:* ${notes}\n\nMohon konfirmasi ketersediaan tempatnya. Terima kasih!`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    showToast(i18nDict[currentLang].toast_res_redirect);
}

function openLightbox(index) {
    const item = galleryItems[index];
    if (!item) return;

    document.getElementById('lightbox-img').src = item.src;
    document.getElementById('lightbox-title').textContent = item.title[currentLang];
    document.getElementById('lightbox-desc').textContent = item.desc[currentLang];

    const modal = document.getElementById('gallery-lightbox');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeLightbox() {
    const modal = document.getElementById('gallery-lightbox');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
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

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
}

function closeMobileMenu() {
    if (mobileMenu) mobileMenu.classList.add('hidden');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const payModal = document.getElementById('payment-modal');
    const lightbox = document.getElementById('gallery-lightbox');
    const drawer = document.getElementById('cart-drawer');
    if (payModal && !payModal.classList.contains('hidden')) closePaymentModal();
    if (lightbox && !lightbox.classList.contains('hidden')) closeLightbox();
    if (drawer && !drawer.classList.contains('hidden')) toggleCartDrawer();
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) closeMobileMenu();
});

window.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('res-date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;

    applySiteContentOverrides();
    renderMenu('semua');
    renderAddOns();
    updateCartUI();
    syncOrdersFromStorage();
    safeCreateIcons();
});