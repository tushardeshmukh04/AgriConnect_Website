const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['machine', 'equipment', 'labor'], required: true },
  name: { type: String, required: true },  // e.g., "Tractor", "Plow", "Harvesting Labor"
  description: { type: String },
  pricePerDay: { type: Number },
  availability: { type: Boolean, default: true },
  location: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Service', serviceSchema);