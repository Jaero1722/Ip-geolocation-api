const express = require('express');
const router = express.Router();
const { login, getUser } = require('../controllers/authController');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/login', login);
router.get('/user', verifyToken, getUser);

module.exports = router;
