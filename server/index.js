const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const ensayosRoutes = require('./routes/ensayos');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/ensayos', ensayosRoutes);
const tratamientosRoutes = require('./routes/tratamientos');
app.use('/api/tratamientos', tratamientosRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
