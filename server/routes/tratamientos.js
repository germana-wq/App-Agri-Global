
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const prisma = require('../db');
const { Prisma } = require('@prisma/client');

// Get all tratamientos for a specific ensayo
router.get('/ensayo/:ensayoId', auth, async (req, res) => {
  try {
    const { ensayoId } = req.params;
    const tratamientos = await prisma.tratamiento.findMany({
      where: { ensayoId: parseInt(ensayoId) },
    });
    res.json(tratamientos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while fetching tratamientos' });
  }
});

// Create a new tratamiento for a specific ensayo
router.post('/ensayo/:ensayoId', auth, async (req, res) => {
  try {
    const { ensayoId } = req.params;
    const { name, dose, application_moment } = req.body;
    if (!name || !dose || !application_moment) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const newTratamiento = await prisma.tratamiento.create({
      data: {
        name,
        dose,
        application_moment,
        ensayoId: parseInt(ensayoId),
      },
    });
    res.status(201).json(newTratamiento);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while creating the tratamiento' });
  }
});

// Update a tratamiento
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, dose, application_moment } = req.body;
    const updatedTratamiento = await prisma.tratamiento.update({
      where: { id: parseInt(id) },
      data: { name, dose, application_moment },
    });
    res.json(updatedTratamiento);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return res.status(404).json({ error: 'Tratamiento not found' });
    }
    console.error(error);
    res.status(500).json({ error: 'An error occurred while updating the tratamiento' });
  }
});

// Delete a tratamiento
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.tratamiento.delete({
      where: { id: parseInt(id) },
    });
    res.status(204).send();
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return res.status(404).json({ error: 'Tratamiento not found' });
    }
    console.error(error);
    res.status(500).json({ error: 'An error occurred while deleting the tratamiento' });
  }
});

module.exports = router;
