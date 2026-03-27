const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    if(decoded.userId)
    {
        req.userId = decoded.userId;
    }
    else
    {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    next();
}

module.exports = authMiddleware;