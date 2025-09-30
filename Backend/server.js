const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const multer = require('multer');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const connectDB = require('./config/db');
connectDB();

app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

const PORT = process.env.PORT || 8000;
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);
const cropRoutes = require('./routes/crops');
app.use('/api/crops', cropRoutes);
const serviceRoutes = require('./routes/services');
app.use('/api/services', serviceRoutes);
app.use('/uploads', express.static('uploads'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});