const crypto = require('crypto');

function getSupabaseConfig() {
    const url = (process.env.SUPABASE_URL || '')
        .trim()
        .replace(/\/rest\/v1\/?$/i, '')
        .replace(/\/+$/, '');
    const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
    if (!url || !serviceKey) {
        const err = new Error('SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum dikonfigurasi di Environment Variables.');
        err.statusCode = 500;
        throw err;
    }
    return { url, serviceKey };
}

function getAuthSecrets() {
    return {
        ownerPassword: process.env.OWNER_PASSWORD || 'arunaowner2026',
        managerPassword: process.env.MANAGER_PASSWORD || 'arunamanager2026',
        cashierPin: process.env.CASHIER_PIN || '123456',
        sessionSecret: process.env.SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || 'aruna-dev-secret'
    };
}

function signToken(role) {
    const { sessionSecret } = getAuthSecrets();
    const payload = Buffer.from(JSON.stringify({
        role,
        exp: Date.now() + 1000 * 60 * 60 * 24 // 24 jam
    })).toString('base64url');
    const sig = crypto.createHmac('sha256', sessionSecret).update(payload).digest('base64url');
    return `${payload}.${sig}`;
}

function verifyToken(req, allowedRoles) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token || !token.includes('.')) return null;

    const [payloadB64, sigB64] = token.split('.');
    const { sessionSecret } = getAuthSecrets();
    const expectedSig = crypto.createHmac('sha256', sessionSecret).update(payloadB64).digest('base64url');

    const sigBuf = Buffer.from(sigB64);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        return null;
    }

    try {
        const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
        if (!payload || !payload.role || Date.now() > payload.exp) return null;
        if (Array.isArray(allowedRoles) && !allowedRoles.includes(payload.role)) return null;
        return payload;
    } catch {
        return null;
    }
}

async function supabaseRequest(path, { method = 'GET', body, headers = {} } = {}) {
    const { url, serviceKey } = getSupabaseConfig();
    const res = await fetch(`${url}/rest/v1/${path}`, {
        method,
        headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
            'Content-Type': 'application/json',
            ...headers
        },
        body: body !== undefined ? JSON.stringify(body) : undefined
    });

    const text = await res.text();
    let data = null;
    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }
    }

    if (!res.ok) {
        const msg = (data && (data.message || data.error_description || data.hint)) || `Supabase error (${res.status})`;
        const err = new Error(msg);
        err.statusCode = res.status;
        throw err;
    }

    return data;
}

async function readJsonBody(req) {
    if (req.body && typeof req.body === 'object') return req.body;
    if (typeof req.body === 'string') return JSON.parse(req.body || '{}');

    return new Promise((resolve, reject) => {
        let raw = '';
        req.on('data', chunk => { raw += chunk; });
        req.on('end', () => {
            if (!raw) return resolve({});
            try {
                resolve(JSON.parse(raw));
            } catch (err) {
                reject(err);
            }
        });
        req.on('error', reject);
    });
}

function sendJson(res, status, data) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));
}

module.exports = {
    getAuthSecrets,
    signToken,
    verifyToken,
    supabaseRequest,
    readJsonBody,
    sendJson
};
