const STORAGE_ORDERS_KEY = 'aruna_pos_orders_v1';
const STORAGE_SEQ_KEY = 'aruna_pos_seq_v1';
const SESSION_UNLOCK_KEY = 'aruna_pos_unlocked_v1';
const CASHIER_PIN = '123456';

let currentLang = 'id';
let currentPosFilter = 'all';
let activeQrisOrderId = null;

let cashierOrders = JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY) || '[]');
let orderSequence = parseInt(localStorage.getItem(STORAGE_SEQ_KEY) || '1', 10);

const i18nDict = {
    id: {
        pos_title: "Kasir POS • Aruna Coffee",
        pos_subtitle: "Gunung Menir • Pantau pesanan customer & pembayaran QRIS / Tunai",
        pos_new_order: "+ Pesanan Kasir",
        pos_store_link: "Halaman Menu",
        pos_stat_total: "Total Pesanan",
        pos_stat_unpaid: "Menunggu Bayar",
        pos_stat_paid: "Lunas / Diproses",
        pos_stat_revenue: "Pendapatan Lunas",
        pos_tab_all: "Semua Pesanan",
        pos_tab_unpaid: "Belum Dibayar",
        pos_tab_paid: "Lunas & Selesai",
        pos_clear_done: "Bersihkan Pesanan Selesai",
        pos_empty_title: "Belum Ada Pesanan Masuk",
        pos_empty_desc: "Pesanan yang dikirim customer dari halaman menu (index.html) akan langsung muncul di sini secara otomatis.",
        pos_btn_confirm_pay: "Konfirmasi Lunas",
        pos_btn_show_qr: "Tampilkan QRIS",
        pos_btn_serve: "Tandai Selesai Disajikan",
        pos_status_unpaid: "Menunggu Pembayaran",
        pos_status_paid: "Lunas • Sedang Disiapkan",
        pos_status_done: "Selesai Disajikan",
        pay_qris: "Pembayaran QRIS",
        pay_customer_label: "Pemesan / Meja",
        cart_total_label: "Total Tagihan",
        pos_qris_hint: "Arahkan layar ini ke customer untuk melakukan scan QRIS, lalu konfirmasi setelah pembayaran masuk.",
        walkin_title: "Input Pesanan Baru (Walk-in)",
        cart_note_label: "Nama Pemesan / No. Meja *",
        walkin_select_menu: "Pilih Menu *",
        walkin_qty: "Jumlah *",
        cart_pay_method: "Metode Bayar",
        walkin_submit: "Simpan Pesanan ke Antrean",
        toast_new_incoming: "Pesanan baru masuk dari halaman customer!",
        toast_pos_paid: "Pembayaran pesanan #{code} dikonfirmasi lunas!",
        toast_pos_done: "Pesanan #{code} selesai disajikan!",
        toast_cleared: "Riwayat pesanan selesai telah dibersihkan.",
        lock_title: "Akses Kasir Terkunci",
        lock_subtitle: "Masukkan PIN atau password kasir untuk membuka halaman POS.",
        lock_label: "PIN / Password Kasir",
        lock_submit: "Buka Kasir POS",
        lock_back: "Kembali ke Halaman Menu",
        lock_error: "PIN / password salah. Silakan coba lagi.",
        pos_lock_btn: "Kunci",
        toast_unlocked: "Akses kasir berhasil dibuka.",
        toast_locked: "Halaman kasir dikunci."
    },
    en: {
        pos_title: "Cashier POS • Aruna Coffee",
        pos_subtitle: "Gunung Menir • Manage incoming customer orders & QRIS / Cash payments",
        pos_new_order: "+ Walk-in Order",
        pos_store_link: "Menu Page",
        pos_stat_total: "Total Orders",
        pos_stat_unpaid: "Awaiting Payment",
        pos_stat_paid: "Paid / Preparing",
        pos_stat_revenue: "Paid Revenue",
        pos_tab_all: "All Orders",
        pos_tab_unpaid: "Unpaid",
        pos_tab_paid: "Paid & Completed",
        pos_clear_done: "Clear Completed Orders",
        pos_empty_title: "No Incoming Orders Yet",
        pos_empty_desc: "Orders submitted by customers from the menu page (index.html) will appear here automatically in real time.",
        pos_btn_confirm_pay: "Confirm Paid",
        pos_btn_show_qr: "Show QRIS",
        pos_btn_serve: "Mark as Served",
        pos_status_unpaid: "Awaiting Payment",
        pos_status_paid: "Paid • Preparing",
        pos_status_done: "Served",
        pay_qris: "QRIS Payment",
        pay_customer_label: "Guest / Table",
        cart_total_label: "Total Bill",
        pos_qris_hint: "Show this screen to the customer to scan QRIS, then confirm once payment is received.",
        walkin_title: "New Walk-in Order",
        cart_note_label: "Guest Name / Table No. *",
        walkin_select_menu: "Select Menu *",
        walkin_qty: "Quantity *",
        cart_pay_method: "Payment Method",
        walkin_submit: "Add Order to Queue",
        toast_new_incoming: "New incoming order from customer page!",
        toast_pos_paid: "Payment for #{code} confirmed as paid!",
        toast_pos_done: "Order #{code} marked as served!",
        toast_cleared: "Completed orders history cleared.",
        lock_title: "Cashier Access Locked",
        lock_subtitle: "Enter cashier PIN or password to open the POS dashboard.",
        lock_label: "Cashier PIN / Password",
        lock_submit: "Unlock Cashier POS",
        lock_back: "Back to Menu Page",
        lock_error: "Incorrect PIN / password. Please try again.",
        pos_lock_btn: "Lock",
        toast_unlocked: "Cashier POS unlocked.",
        toast_locked: "Cashier screen locked."
    }
};

function safeCreateIcons() {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
}

function formatRupiah(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

function saveOrdersToStorage() {
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(cashierOrders));
    localStorage.setItem(STORAGE_SEQ_KEY, String(orderSequence));
}

function syncOrdersFromStorage(notifyNew = false) {
    const latestOrders = JSON.parse(localStorage.getItem(STORAGE_ORDERS_KEY) || '[]');
    const latestSeq = parseInt(localStorage.getItem(STORAGE_SEQ_KEY) || '1', 10);

    if (notifyNew && latestOrders.length > cashierOrders.length) {
        showToast(i18nDict[currentLang].toast_new_incoming);
    }

    cashierOrders = latestOrders;
    orderSequence = latestSeq;
    renderCashierOrders();
}

window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_ORDERS_KEY || e.key === STORAGE_SEQ_KEY) {
        if (isCashierUnlocked()) {
            syncOrdersFromStorage(true);
        }
    }
});

function isCashierUnlocked() {
    return sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1';
}

function applyCashierLockState() {
    const lockScreen = document.getElementById('kasir-lock-screen');
    const header = document.getElementById('kasir-header');
    const main = document.getElementById('main-content');
    const unlocked = isCashierUnlocked();

    if (unlocked) {
        lockScreen.classList.add('hidden');
        header.classList.remove('hidden');
        main.classList.remove('hidden');
        syncOrdersFromStorage(false);
    } else {
        lockScreen.classList.remove('hidden');
        header.classList.add('hidden');
        main.classList.add('hidden');
        const pinInput = document.getElementById('kasir-pin-input');
        if (pinInput) {
            pinInput.value = '';
            pinInput.focus();
        }
    }
    safeCreateIcons();
}

function unlockCashier(event) {
    event.preventDefault();
    const pinInput = document.getElementById('kasir-pin-input');
    const errorEl = document.getElementById('kasir-pin-error');
    const enteredPin = (pinInput.value || '').trim();

    if (enteredPin === CASHIER_PIN) {
        sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
        errorEl.classList.add('hidden');
        pinInput.classList.remove('border-terracotta-600');
        applyCashierLockState();
        showToast(i18nDict[currentLang].toast_unlocked);
    } else {
        errorEl.textContent = i18nDict[currentLang].lock_error;
        errorEl.classList.remove('hidden');
        pinInput.classList.add('border-terracotta-600');
        pinInput.select();
    }
}

function lockCashier() {
    sessionStorage.removeItem(SESSION_UNLOCK_KEY);
    closeQrisModal();
    closeWalkInModal();
    applyCashierLockState();
    showToast(i18nDict[currentLang].toast_locked);
}

function togglePinVisibility() {
    const pinInput = document.getElementById('kasir-pin-input');
    const eyeIcon = document.getElementById('kasir-pin-eye');
    const isPassword = pinInput.type === 'password';
    pinInput.type = isPassword ? 'text' : 'password';
    if (eyeIcon) {
        eyeIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
        safeCreateIcons();
    }
}

function setLanguage(lang) {
    if (!i18nDict[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const btnId = document.getElementById('lang-btn-id');
    const btnEn = document.getElementById('lang-btn-en');
    if (lang === 'id') {
        btnId.className = "px-2.5 py-1 rounded-full bg-olive-700 text-cream-50 transition-all";
        btnEn.className = "px-2.5 py-1 rounded-full text-cream-200/75 hover:text-cream-50 transition-all";
    } else {
        btnEn.className = "px-2.5 py-1 rounded-full bg-olive-700 text-cream-50 transition-all";
        btnId.className = "px-2.5 py-1 rounded-full text-cream-200/75 hover:text-cream-50 transition-all";
    }

    const dict = i18nDict[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    renderCashierOrders();
}

function filterCashierOrders(filter) {
    currentPosFilter = filter;
    document.querySelectorAll('.pos-filter-btn').forEach(btn => {
        if (btn.dataset.posFilter === filter) {
            btn.classList.add('active', 'bg-olive-700', 'text-cream-50', 'shadow-sm');
            btn.classList.remove('bg-cream-50', 'text-coffee-900', 'border', 'border-cream-300', 'hover:bg-cream-200');
        } else {
            btn.classList.remove('active', 'bg-olive-700', 'text-cream-50', 'shadow-sm');
            btn.classList.add('bg-cream-50', 'text-coffee-900', 'border', 'border-cream-300', 'hover:bg-cream-200');
        }
    });
    renderCashierOrders();
}

function markOrderPaid(orderId) {
    const order = cashierOrders.find(o => o.id === orderId);
    if (!order) return;
    order.status = 'paid';
    saveOrdersToStorage();
    renderCashierOrders();
    showToast(i18nDict[currentLang].toast_pos_paid.replace('{code}', order.code));
}

function markOrderServed(orderId) {
    const order = cashierOrders.find(o => o.id === orderId);
    if (!order) return;
    order.status = 'done';
    saveOrdersToStorage();
    renderCashierOrders();
    showToast(i18nDict[currentLang].toast_pos_done.replace('{code}', order.code));
}

function clearCompletedOrders() {
    cashierOrders = cashierOrders.filter(o => o.status !== 'done');
    saveOrdersToStorage();
    renderCashierOrders();
    showToast(i18nDict[currentLang].toast_cleared);
}

function openQrisModal(orderId) {
    const order = cashierOrders.find(o => o.id === orderId);
    if (!order) return;
    activeQrisOrderId = order.id;

    document.getElementById('qris-modal-code').textContent = `ORDER #${order.code}`;
    document.getElementById('qris-modal-customer').textContent = order.customer;
    document.getElementById('qris-modal-total').textContent = formatRupiah(order.total);

    const modal = document.getElementById('qris-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    safeCreateIcons();
}

function closeQrisModal() {
    const modal = document.getElementById('qris-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function confirmQrisFromModal() {
    if (activeQrisOrderId !== null) {
        markOrderPaid(activeQrisOrderId);
    }
    closeQrisModal();
}

function openWalkInModal() {
    const modal = document.getElementById('walkin-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeWalkInModal() {
    const modal = document.getElementById('walkin-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function submitWalkInOrder(e) {
    e.preventDefault();
    const customer = document.getElementById('walkin-customer').value.trim();
    const [itemName, priceStr] = document.getElementById('walkin-menu').value.split('|');
    const qty = parseInt(document.getElementById('walkin-qty').value, 10) || 1;
    const method = document.getElementById('walkin-method').value;
    const unitPrice = parseInt(priceStr, 10);

    const orderCode = `ARN-${String(orderSequence).padStart(3, '0')}`;
    orderSequence += 1;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    const newOrder = {
        id: Date.now(),
        code: orderCode,
        customer,
        items: [{ name: itemName, price: unitPrice, qty }],
        total: unitPrice * qty,
        method,
        status: 'unpaid',
        time: timeStr
    };

    cashierOrders.unshift(newOrder);
    saveOrdersToStorage();
    renderCashierOrders();

    document.getElementById('walkin-customer').value = '';
    document.getElementById('walkin-qty').value = '1';
    closeWalkInModal();
    showToast(i18nDict[currentLang].toast_new_incoming);
}

function renderCashierOrders() {
    const grid = document.getElementById('cashier-orders-grid');
    const dict = i18nDict[currentLang];

    const totalOrders = cashierOrders.length;
    const unpaidOrders = cashierOrders.filter(o => o.status === 'unpaid').length;
    const paidOrDoneOrders = cashierOrders.filter(o => o.status === 'paid' || o.status === 'done').length;
    const paidRevenue = cashierOrders
        .filter(o => o.status === 'paid' || o.status === 'done')
        .reduce((sum, o) => sum + o.total, 0);

    document.getElementById('pos-stat-orders').textContent = totalOrders;
    document.getElementById('pos-stat-pending').textContent = unpaidOrders;
    document.getElementById('pos-stat-completed').textContent = paidOrDoneOrders;
    document.getElementById('pos-stat-income').textContent = formatRupiah(paidRevenue);

    const filtered = cashierOrders.filter(o => {
        if (currentPosFilter === 'unpaid') return o.status === 'unpaid';
        if (currentPosFilter === 'paid') return o.status === 'paid' || o.status === 'done';
        return true;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full rounded-3xl bg-cream-50 border border-cream-300 p-14 text-center text-coffee-700 shadow-sm">
                <div class="w-16 h-16 rounded-full bg-olive-700/15 text-olive-700 flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="receipt" class="w-8 h-8"></i>
                </div>
                <h3 class="font-serif text-2xl font-bold text-coffee-900">${dict.pos_empty_title}</h3>
                <p class="text-sm text-coffee-600 mt-1 max-w-md mx-auto">${dict.pos_empty_desc}</p>
            </div>
        `;
        safeCreateIcons();
        return;
    }

    grid.innerHTML = filtered.map(order => {
        const statusBadge = order.status === 'unpaid'
            ? `<span class="px-3 py-1 rounded-full bg-terracotta-500/15 text-terracotta-600 text-xs font-bold">${dict.pos_status_unpaid}</span>`
            : order.status === 'paid'
                ? `<span class="px-3 py-1 rounded-full bg-olive-700/15 text-olive-800 text-xs font-bold">${dict.pos_status_paid}</span>`
                : `<span class="px-3 py-1 rounded-full bg-coffee-800/15 text-coffee-800 text-xs font-bold">${dict.pos_status_done}</span>`;

        const methodBadge = order.method === 'QRIS'
            ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-olive-700 text-cream-50 text-[11px] font-bold"><i data-lucide="qr-code" class="w-3 h-3"></i> QRIS</span>`
            : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-coffee-800 text-cream-50 text-[11px] font-bold"><i data-lucide="wallet" class="w-3 h-3"></i> Kasir</span>`;

        return `
        <div class="rounded-3xl bg-cream-50 border border-cream-300 p-5 shadow-md flex flex-col justify-between space-y-4">
            <div>
                <div class="flex items-start justify-between gap-2 pb-3 border-b border-cream-200">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="font-bold text-sm text-olive-800">#${order.code}</span>
                            ${methodBadge}
                        </div>
                        <h4 class="font-serif text-xl font-bold text-coffee-900 mt-1">${order.customer}</h4>
                        <p class="text-[11px] text-coffee-600">${order.time} WIB</p>
                    </div>
                    ${statusBadge}
                </div>

                <ul class="py-3 space-y-2 text-xs text-coffee-800 border-b border-cream-200">
                    ${order.items.map(item => `
                        <li class="flex justify-between gap-2">
                            <span><strong>${item.qty}x</strong> ${item.name}</span>
                            <span class="font-semibold text-coffee-900">${formatRupiah(item.price * item.qty)}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>

            <div class="space-y-3">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-semibold text-coffee-600">Total</span>
                    <span class="font-serif text-xl font-bold text-olive-800">${formatRupiah(order.total)}</span>
                </div>

                ${order.status === 'unpaid' ? `
                    <div class="grid grid-cols-2 gap-2">
                        <button onclick="openQrisModal(${order.id})" class="py-2.5 px-3 rounded-xl bg-cream-200 hover:bg-cream-300 text-coffee-900 text-xs font-bold transition flex items-center justify-center gap-1">
                            <i data-lucide="qr-code" class="w-3.5 h-3.5"></i>
                            <span>${dict.pos_btn_show_qr}</span>
                        </button>
                        <button onclick="markOrderPaid(${order.id})" class="py-2.5 px-3 rounded-xl bg-olive-700 hover:bg-olive-800 text-cream-50 text-xs font-bold transition flex items-center justify-center gap-1">
                            <i data-lucide="check" class="w-3.5 h-3.5"></i>
                            <span>${dict.pos_btn_confirm_pay}</span>
                        </button>
                    </div>
                ` : order.status === 'paid' ? `
                    <button onclick="markOrderServed(${order.id})" class="w-full py-2.5 px-4 rounded-xl bg-coffee-900 hover:bg-olive-700 text-cream-50 text-xs font-bold transition flex items-center justify-center gap-1.5">
                        <i data-lucide="coffee" class="w-4 h-4"></i>
                        <span>${dict.pos_btn_serve}</span>
                    </button>
                ` : ``}
            </div>
        </div>
        `;
    }).join('');

    safeCreateIcons();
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
    const qrisModal = document.getElementById('qris-modal');
    const walkinModal = document.getElementById('walkin-modal');
    if (qrisModal && !qrisModal.classList.contains('hidden')) closeQrisModal();
    if (walkinModal && !walkinModal.classList.contains('hidden')) closeWalkInModal();
});

window.addEventListener('DOMContentLoaded', () => {
    const pinInput = document.getElementById('kasir-pin-input');
    if (pinInput) {
        pinInput.addEventListener('input', () => {
            const errorEl = document.getElementById('kasir-pin-error');
            if (errorEl) errorEl.classList.add('hidden');
            pinInput.classList.remove('border-terracotta-600');
        });
    }
    applyCashierLockState();
});
