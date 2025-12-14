/**
 * Role-Based Access Control (RBAC) Middleware
 * Restricts access to routes based on user roles
 */

/**
 * Check if user has required role(s)
 * @param  {...string} roles - Allowed roles (e.g., 'admin', 'user')
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required',
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied. Required role: ${roles.join(' or ')}. Your role: ${req.user.role}`,
            });
        }

        next();
    };
};

/**
 * Check if user is admin
 */
const isAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required',
        });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Admin access required',
        });
    }

    next();
};

/**
 * Check if user is accessing their own resource
 * @param {string} paramName - Name of the parameter containing user ID
 */
const isOwnerOrAdmin = (paramName = 'id') => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required',
            });
        }

        const resourceUserId = req.params[paramName] || req.body.userId;

        // Admin can access any resource
        if (req.user.role === 'admin') {
            return next();
        }

        // User can only access their own resources
        if (resourceUserId && resourceUserId !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You can only access your own resources.',
            });
        }

        next();
    };
};

module.exports = {
    authorize,
    isAdmin,
    isOwnerOrAdmin,
};
