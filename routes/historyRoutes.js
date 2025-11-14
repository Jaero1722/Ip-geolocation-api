const express = require('express');
const router = express.Router();
const { 
  saveSearchHistory, 
  getSearchHistory, 
  deleteSearchHistory,
  deleteAllSearchHistory 
} = require('../controllers/historyController');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/save', verifyToken, saveSearchHistory);
router.get('/', verifyToken, getSearchHistory);
router.delete('/', verifyToken, deleteSearchHistory);
router.delete('/clear/all', verifyToken, deleteAllSearchHistory);

module.exports = router;
