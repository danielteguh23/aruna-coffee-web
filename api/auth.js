const { getAuthSecrets, signToken, readJsonBody, sendJson } = require('./_supabase');

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return sendJson(res, 405, { error: 'Method not allowed' });
    }

    try {
        const body = await readJsonBody(req);
        const { type, role, password, pin } = body || {};
        const secrets = getAuthSecrets();

        if (type === 'cashier') {
            if (String(pin || '').trim() === secrets.cashierPin) {
                return sendJson(res, 200, { token: signToken('cashier'), role: 'cashier' });
            }
            return sendJson(res, 401, { error: 'PIN / password salah. Silakan coba lagi.' });
        }

        if (type === 'admin') {
            const entered = String(password || '').trim();
            if (entered === secrets.cashierPin) {
                return sendJson(res, 403, {
                    error: 'Akses ditolak: PIN Kasir tidak memiliki izin ke Admin Dashboard (khusus Manager / Owner).'
                });
            }

            if (role === 'owner' && entered === secrets.ownerPassword) {
                return sendJson(res, 200, { token: signToken('owner'), role: 'owner' });
            }
            if (role === 'manager' && entered === secrets.managerPassword) {
                return sendJson(res, 200, { token: signToken('manager'), role: 'manager' });
            }
            return sendJson(res, 401, { error: 'Password salah untuk peran yang dipilih. Silakan coba lagi.' });
        }

        return sendJson(res, 400, { error: 'Tipe autentikasi tidak valid.' });
    } catch (err) {
        return sendJson(res, err.statusCode || 500, { error: err.message || 'Gagal memproses login.' });
    }
};
