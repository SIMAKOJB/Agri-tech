// Authentication middleware

function requireAuth(req, res, next) {
    if (req.session && req.session.user) {
        next();
    } else {
        res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }
}

function requireRole(role) {
    return (req, res, next) => {
        if (req.session && req.session.user && req.session.user.role === role) {
            next();
        } else {
            res.status(403).json({
                success: false,
                message: `Insufficient permissions. ${role} role required.`
            });
        }
    };
}

module.exports = {
    requireAuth,
    requireRole
};