const express = require('express');
const auth = require('../middlewares/auth');
const protectedController = require('../controllers/protected.controller');
const router = express.Router();

router.use(auth.protect);

router.get('/me/welcome', protectedController.getWelcome);
router.get('/me/account-summary', protectedController.getAccountSummary);

router.use(auth.restrictTo('admin'));
router.get('/admin/overview', protectedController.getAdminOverview);
router.get('/admin/users', protectedController.getAllUsers);
router.delete('/admin/users/:id', protectedController.deleteUser);

module.exports = router;