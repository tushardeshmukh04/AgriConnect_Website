const express = require('express');
const auth = require('../middleware/auth');
const Crop = require('../models/Crop');
const Order = require('../models/Order');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Set up multer for image upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Post a crop (farmer only)
router.post('/', auth, upload.single('image'), async (req, res) => {
  if (req.user.role !== 'farmer') return res.status(403).json({ msg: 'Access denied' });
  const { name, description, price, quantity, location } = req.body;
  try {
    const crop = new Crop({ 
      farmer: req.user.id, 
      name, 
      description, 
      price, 
      quantity, 
      location, 
      image: req.file ? `/uploads/${req.file.filename}` : null 
    });
    await crop.save();
    res.json(crop);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all available crops (public)
router.get('/', async (req, res) => {
  try {
    const crops = await Crop.find({ status: 'available' }).populate('farmer', 'name location');
    res.json(crops);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Buy a crop (consumer only)
router.post('/buy/:cropId', auth, async (req, res) => {
  if (req.user.role !== 'consumer') return res.status(403).json({ msg: 'Access denied' });
  const { quantity } = req.body;
  try {
    const crop = await Crop.findById(req.params.cropId);
    if (!crop || crop.quantity < quantity) return res.status(400).json({ msg: 'Invalid quantity' });

    const totalPrice = crop.price * quantity;
    const order = new Order({ buyer: req.user.id, itemType: 'crop', item: crop._id, quantity, totalPrice });
    await order.save();

    crop.quantity -= quantity;
    if (crop.quantity === 0) crop.status = 'sold';
    await crop.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;