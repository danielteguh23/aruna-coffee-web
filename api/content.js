const { verifyToken, supabaseRequest, readJsonBody, sendJson } = require('./_supabase');

function mapMenuRow(row) {
    return {
        id: row.id,
        name: row.name,
        category: row.category,
        categoryLabel: row.category_label,
        hotPrice: row.hot_price,
        icePrice: row.ice_price,
        badge: row.badge || null,
        badgeColor: row.badge_color || '',
        description: row.description || { id: '', en: '' },
        image: row.image,
        sortOrder: row.sort_order
    };
}

module.exports = async function handler(req, res) {
    try {
        if (req.method === 'GET') {
            const [settingsRows, menuRows] = await Promise.all([
                supabaseRequest('site_settings?id=eq.main&select=*'),
                supabaseRequest('menu_items?select=*&order=sort_order.asc,id.asc')
            ]);

            const settings = Array.isArray(settingsRows) && settingsRows[0] ? settingsRows[0] : null;
            return sendJson(res, 200, {
                hero: settings ? settings.hero : null,
                about: settings ? settings.about : null,
                gallery: settings ? settings.gallery : null,
                location: settings ? settings.location : null,
                menu: Array.isArray(menuRows) ? menuRows.map(mapMenuRow) : [],
                updatedAt: settings ? settings.updated_at : null
            });
        }

        if (req.method === 'PUT') {
            const auth = verifyToken(req, ['owner', 'manager']);
            if (!auth) {
                return sendJson(res, 403, { error: 'Akses ditolak. Hanya Manager atau Owner yang dapat mengubah konten.' });
            }

            const body = await readJsonBody(req);
            const updatePayload = { updated_at: new Date().toISOString() };
            if (body.hero) updatePayload.hero = body.hero;
            if (body.about) updatePayload.about = body.about;
            if (body.gallery) updatePayload.gallery = body.gallery;
            if (body.location) updatePayload.location = body.location;

            const updated = await supabaseRequest('site_settings?id=eq.main', {
                method: 'PATCH',
                headers: { Prefer: 'return=representation' },
                body: updatePayload
            });

            const row = Array.isArray(updated) && updated[0] ? updated[0] : null;
            return sendJson(res, 200, { ok: true, updatedAt: row ? row.updated_at : updatePayload.updated_at });
        }

        return sendJson(res, 405, { error: 'Method not allowed' });
    } catch (err) {
        return sendJson(res, err.statusCode || 500, { error: err.message || 'Gagal memproses konten.' });
    }
};
