const User = require('../models/User');
const jwt = require('jsonwebtoken');
const argon2 = require('argon2');

const signToken = (id, role) => jwt.sign({ id, role }, process.env.JWT_SECRET);

exports.signup = async (req, res) => {
    const user = await User.create(req.body);
    res.status(201).json({ status: 'success', data: { user } });
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || !(await argon2.verify(user.password, password))) {
        return res.status(401).json({ message: 'بيانات الاعتماد غير صحيحة' });
    }

    const token = signToken(user._id, user.role);
    res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    });
    res.status(200).json({ status: 'success' });
};

exports.logout = (req, res) => {
    res.cookie('jwt', 'loggedout', { expires: new Date(Date.now() + 10 * 1000), httpOnly: true });
    res.status(200).json({ status: 'success' });
};