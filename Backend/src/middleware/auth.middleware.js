const jwt = require('jsonwebtoken');

async function authMiddleware(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Please log in.' });
    }
    const secret = process.env.JWT_SECRET;
    try {
        const payload = jwt.verify(token, secret, { algorithms: ['HS256'] });

        if (typeof payload.sub !== 'string' || !payload.sub || !Number.isFinite(payload.exp)) {
            return res.status(401).json({ message: 'Invalid session. Please log in again.' });
        }

        req.user = { id: payload.sub,role:payload.role };
    } catch {
        return res.status(401).json({ message: 'Invalid or expired session. Please log in again.' });
    }

    return next();
}

module.exports = authMiddleware;

