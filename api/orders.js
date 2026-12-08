const { verifyToken, supabaseRequest, readJsonBody, sendJson } = require('./_supabase');

function formatOrderRow(row) {
    const dt = row.created_at ? new Date(row.created_at) : new Date();
    const time = dt.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Jakarta'
    });
    return {
        id: row.id,
        code: row.code,
        customer: row.customer,
        items: row.items || [],
        total: row.total,
        method: row.method,
        status: row.status,
        source: row.source,
        time
    };
}

module.exports = async function handler(req, res) {
    try {
        if (req.method === 'GET') {
            const auth = verifyToken(req, ['cashier', 'owner', 'manager']);
            if (!auth) {
                return sendJson(res, 401, { error: 'Autentikasi diperlukan untuk melihat daftar pesanan.' });
            }
            const rows = await supabaseRequest('orders?select=*&order=id.desc');
            return sendJson(res, 200, { orders: Array.isArray(rows) ? rows.map(formatOrderRow) : [] });
        }

        if (req.method === 'POST') {
            const body = await readJsonBody(req);
            const source = body.source === 'kasir' ? 'kasir' : 'customer';

            if (source === 'kasir') {
                const auth = verifyToken(req, ['cashier', 'owner', 'manager']);
                if (!auth) {
                    return sendJson(res, 401, { error: 'Autentikasi kasir diperlukan untuk membuat pesanan kasir.' });
                }
            }

            const latest = await supabaseRequest('orders?select=id&order=id.desc&limit=1');
            const nextNum = Array.isArray(latest) && latest[0] ? latest[0].id + 1 : 1;
            const code = `ARN-${String(nextNum).padStart(3, '0')}`;

            const payload = {
                code,
                customer: String(body.customer || '').trim(),
                items: Array.isArray(body.items) ? body.items : [],
                total: parseInt(body.total, 10) || 0,
                method: String(body.method || 'Kasir').trim(),
                status: 'unpaid',
                source
            };

            const created = await supabaseRequest('orders', {
                method: 'POST',
                headers: { Prefer: 'return=representation' },
                body: payload
            });
            return sendJson(res, 201, { order: formatOrderRow(created[0]) });
        }

        if (req.method === 'PATCH') {
            const auth = verifyToken(req, ['cashier', 'owner', 'manager']);
            if (!auth) {
                return sendJson(res, 401, { error: 'Autentikasi kasir diperlukan.' });
            }
            const body = await readJsonBody(req);
            const id = parseInt(body.id, 10);
            const status = body.status;
            if (!id || !['unpaid', 'paid', 'done'].includes(status)) {
                return sendJson(res, 400, { error: 'Data pembaruan pesanan tidak valid.' });
            }

            const updated = await supabaseRequest(`orders?id=eq.${id}`, {
                method: 'PATCH',
                headers: { Prefer: 'return=representation' },
                body: { status }
            });
            if (!Array.isArray(updated) || updated.length === 0) {
                return sendJson(res, 404, { error: 'Pesanan tidak ditemukan.' });
            }
            return sendJson(res, 200, { order: formatOrderRow(updated[0]) });
        }

        if (req.method === 'DELETE') {
            const auth = verifyToken(req, ['cashier', 'owner', 'manager']);
            if (!auth) {
                return sendJson(res, 401, { error: 'Autentikasi kasir diperlukan.' });
            }
            await supabaseRequest('orders?status=eq.done', { method: 'DELETE' });
            return sendJson(res, 200, { ok: true });
        }

        return sendJson(res, 405, { error: 'Method not allowed' });
    } catch (err) {
        return sendJson(res, err.statusCode || 500, { error: err.message || 'Gagal memproses pesanan.' });
    }
};
