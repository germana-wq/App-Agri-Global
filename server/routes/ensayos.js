const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../db');

// Get all ensayos for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM ensayos WHERE user_id = $1', [req.user.userId]);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a new ensayo
router.post('/', auth, async (req, res) => {
  try {
    const { campaign, region, country, crop, name } = req.body;
    const result = await db.query(
      'INSERT INTO ensayos (user_id, campaign, region, country, crop, name) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [req.user.userId, campaign, region, country, crop, name]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update an ensayo
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { campaign, region, country, crop, name } = req.body;
    const result = await db.query(
      'UPDATE ensayos SET campaign = $1, region = $2, country = $3, crop = $4, name = $5 WHERE id = $6 AND user_id = $7 RETURNING *',
      [campaign, region, country, crop, name, id, req.user.userId]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete an ensayo
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM ensayos WHERE id = $1 AND user_id = $2', [id, req.user.userId]);
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
