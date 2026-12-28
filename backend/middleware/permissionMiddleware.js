
const hasPermission = (requiredPermission) => {
    return (req, res, next) => {
        try {
        
            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: "Authentication required."
                });
            }

            if (!req.user.permissions.includes(requiredPermission)) {
                return res.status(403).json({
                    success: false,
                    message: "You do not have permission to perform this action."
                });
            }

            next();

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };
};

module.exports = hasPermission;
