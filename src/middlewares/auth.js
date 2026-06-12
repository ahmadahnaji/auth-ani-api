const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
    try {
        const token = req.cookies.jwt;
        if (!token) return res.status(401).json({ message: 'يرجى تسجيل الدخول' });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) return res.status(401).json({ message: 'المستخدم غير موجود' });

        req.user = user;
        next();
    } catch (err) {
        res.status(401).json({ message: 'توكن غير صالح' });
    }
};

exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'ليس لديك صلاحيات للقيام بهذا الإجراء' });
        }
        next();
    };
};