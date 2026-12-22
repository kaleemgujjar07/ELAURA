const { verifyToken } = require('./VerifyToken');

// Only a logged-in admin may create/update/delete products or upload images.
exports.verifyAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (!req.user?.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }
    next();
  });
};
