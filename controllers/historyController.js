const { db } = require('../database/db');

const saveSearchHistory = (req, res) => {
  const { ip_address, country, city, latitude, longitude } = req.body;
  const userId = req.userId;

  if (!ip_address) {
    return res.status(400).json({ message: 'IP address is required' });
  }

  db.run(
    `INSERT INTO search_history (user_id, ip_address, country, city, latitude, longitude) 
     VALUES (?, ?, ?, ?, ?, ?)`,
    [userId, ip_address, country || null, city || null, latitude || null, longitude || null],
    function(err) {
      if (err) {
        return res.status(500).json({ message: 'Error saving history', error: err });
      }
      res.json({
        message: 'History saved successfully',
        id: this.lastID
      });
    }
  );
};

const getSearchHistory = (req, res) => {
  const userId = req.userId;

  db.all(
    'SELECT * FROM search_history WHERE user_id = ? ORDER BY created_at DESC',
    [userId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ message: 'Error fetching history', error: err });
      }
      res.json({ history: rows });
    }
  );
};

const deleteSearchHistory = (req, res) => {
  const { ids } = req.body;
  const userId = req.userId;

  if (!ids || !Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ message: 'Invalid IDs provided' });
  }

  const placeholders = ids.map(() => '?').join(',');
  const params = [...ids, userId];

  db.run(
    `DELETE FROM search_history WHERE id IN (${placeholders}) AND user_id = ?`,
    params,
    function(err) {
      if (err) {
        return res.status(500).json({ message: 'Error deleting history', error: err });
      }
      res.json({ message: 'History deleted successfully', changes: this.changes });
    }
  );
};

const deleteAllSearchHistory = (req, res) => {
  const userId = req.userId;

  db.run(
    'DELETE FROM search_history WHERE user_id = ?',
    [userId],
    function(err) {
      if (err) {
        return res.status(500).json({ message: 'Error clearing history', error: err });
      }
      res.json({ message: 'All history cleared successfully', changes: this.changes });
    }
  );
};

module.exports = {
  saveSearchHistory,
  getSearchHistory,
  deleteSearchHistory,
  deleteAllSearchHistory
};
