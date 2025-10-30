const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../db');

// Get all tratamientos for a specific ensayo
router.get('/ensayo/:ensayoId', auth, async (req, res) => {
  try {
    const { ensayoId } = req.params;
    const result = await db.query('SELECT * FROM tratamientos WHERE ensayo_id = $1', [ensayoId]);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a new tratamiento for a specific ensayo
router.post('/ensayo/:ensayoId', auth, async (req, res) => {
  try {
    const { ensayoId } = req.params;
    const { name, dose, application_moment } = req.body;
    const result = await db.query(
      'INSERT INTO tratamientos (ensayo_id, name, dose, application_moment) VALUES ($1, $2, $3, $4) RETURNING *',
      [ensayoId, name, dose, application_moment]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a tratamiento
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, dose, application_moment } = req.body;
    const result = await db.query(
      'UPDATE tratamientos SET name = $1, dose = $2, application_moment = $3 WHERE id = $4 RETURNING *',
      [name, dose, application_moment, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a tratamiento
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM tratamientos WHERE id = $1', [id]);
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
