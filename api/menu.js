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
    const auth = verifyToken(req, ['owner', 'manager']);
    if (!auth) {
        return sendJson(res, 403, { error: 'Akses ditolak. Hanya Manager atau Owner yang dapat mengelola menu.' });
    }

    try {
        if (req.method === 'POST') {
            const body = await readJsonBody(req);
            const payload = {
                name: String(body.name || '').trim(),
                category: String(body.category || 'creamy').trim(),
                category_label: String(body.categoryLabel || body.category || 'Menu').trim(),
                hot_price: body.hotPrice || null,
                ice_price: body.icePrice || null,
                badge: body.badge || null,
                badge_color: body.badgeColor || '',
                description: body.description || { id: '', en: '' },
                image: String(body.image || '').trim(),
                sort_order: Number.isFinite(body.sortOrder) ? body.sortOrder : 0
            };

            const created = await supabaseRequest('menu_items', {
                method: 'POST',
                headers: { Prefer: 'return=representation' },
                body: payload
            });
            return sendJson(res, 201, { item: mapMenuRow(created[0]) });
        }

        if (req.method === 'PUT') {
            const body = await readJsonBody(req);
            const id = parseInt(body.id, 10);
            if (!id) return sendJson(res, 400, { error: 'ID menu tidak valid.' });

            const payload = {
                name: String(body.name || '').trim(),
                category: String(body.category || 'creamy').trim(),
                category_label: String(body.categoryLabel || body.category || 'Menu').trim(),
                hot_price: body.hotPrice || null,
                ice_price: body.icePrice || null,
                description: body.description || { id: '', en: '' },
                image: String(body.image || '').trim()
            };

            const updated = await supabaseRequest(`menu_items?id=eq.${id}`, {
                method: 'PATCH',
                headers: { Prefer: 'return=representation' },
                body: payload
            });
            if (!Array.isArray(updated) || updated.length === 0) {
                return sendJson(res, 404, { error: 'Menu tidak ditemukan.' });
            }
            return sendJson(res, 200, { item: mapMenuRow(updated[0]) });
        }

        if (req.method === 'DELETE') {
            const urlObj = new URL(req.url, 'http://localhost');
            const id = parseInt(urlObj.searchParams.get('id'), 10);
            if (!id) return sendJson(res, 400, { error: 'ID menu tidak valid.' });

            await supabaseRequest(`menu_items?id=eq.${id}`, { method: 'DELETE' });
            return sendJson(res, 200, { ok: true });
        }

        return sendJson(res, 405, { error: 'Method not allowed' });
    } catch (err) {
        return sendJson(res, err.statusCode || 500, { error: err.message || 'Gagal mengelola menu.' });
    }
};
