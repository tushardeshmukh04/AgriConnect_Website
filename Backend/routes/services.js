const express = require('express');
const auth = require('../middleware/auth');
const Service = require('../models/Service');
const Order = require('../models/Order');

const router = express.Router();

// Post a service (provider or laborer)
router.post('/', auth, async (req, res) => {
  if (!['service_provider', 'laborer'].includes(req.user.role)) return res.status(403).json({ msg: 'Access denied' });
  const { type, name, description, pricePerDay, location } = req.body;
  try {
    const service = new Service({ provider: req.user.id, type, name, description, pricePerDay, location });
    await service.save();
    res.json(service);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all available services
router.get('/', async (req, res) => {
  try {
    const services = await Service.find({ availability: true }).populate('provider', 'name location role');
    res.json(services);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Hire a service (farmer only)
router.post('/hire/:serviceId', auth, async (req, res) => {
  if (req.user.role !== 'farmer') return res.status(403).json({ msg: 'Access denied' });
  const { duration } = req.body;  // Days
  try {
    const service = await Service.findById(req.params.serviceId);
    if (!service || !service.availability) return res.status(400).json({ msg: 'Invalid' });

    const totalPrice = service.pricePerDay * duration;
    const order = new Order({ buyer: req.user.id, itemType: 'service', item: service._id, duration, totalPrice });
    await order.save();

    service.availability = false;  // Mark as hired; can add logic to reset later
    await service.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;