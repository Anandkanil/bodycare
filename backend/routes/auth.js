const express = require('express');
const { register, login, getMe } = require('../controllers/auth');
const { protectAllowPending } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protectAllowPending, getMe);

module.exports = router;
