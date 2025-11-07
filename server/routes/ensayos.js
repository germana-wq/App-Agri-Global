
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const prisma = require('../db');

const { Prisma } = require('@prisma/client');

// Get all ensayos for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const ensayos = await prisma.ensayo.findMany({
      where: { authorId: req.user.userId },
    });
    res.json(ensayos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while fetching ensayos' });
  }
});

// Create a new ensayo
router.post('/', auth, async (req, res) => {
  try {
    const { campaign, region, country, crop, name } = req.body;
    if (!campaign || !region || !country || !crop || !name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const newEnsayo = await prisma.ensayo.create({
      data: {
        campaign,
        region,
        country,
        crop,
        name,
        authorId: req.user.userId,
      },
    });
    res.status(201).json(newEnsayo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while creating the ensayo' });
  }
});

// Update an ensayo
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const ensayo = await prisma.ensayo.findUnique({
      where: { id: parseInt(id) },
    });

    if (!ensayo) {
      return res.status(404).json({ error: 'Ensayo not found' });
    }

    if (ensayo.authorId !== req.user.userId) {
      return res.status(403).json({ error: 'User not authorized to update this ensayo' });
    }

    const { campaign, region, country, crop, name } = req.body;
    const updatedEnsayo = await prisma.ensayo.update({
      where: { id: parseInt(id) },
      data: { campaign, region, country, crop, name },
    });
    res.json(updatedEnsayo);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return res.status(404).json({ error: 'Ensayo not found' });
    }
    console.error(error);
    res.status(500).json({ error: 'An error occurred while updating the ensayo' });
  }
});

// Delete an ensayo
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const ensayo = await prisma.ensayo.findUnique({
      where: { id: parseInt(id) },
    });

    if (!ensayo) {
      return res.status(404).json({ error: 'Ensayo not found' });
    }

    if (ensayo.authorId !== req.user.userId) {
      return res.status(403).json({ error: 'User not authorized to delete this ensayo' });
    }

    await prisma.ensayo.delete({
      where: { id: parseInt(id) },
    });
    res.status(204).send();
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return res.status(404).json({ error: 'Ensayo not found' });
    }
    console.error(error);
    res.status(500).json({ error: 'An error occurred while deleting the ensayo' });
  }
});

module.exports = router;
