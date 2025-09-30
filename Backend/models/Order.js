const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  itemType: { type: String, enum: ['crop', 'service'], required: true },
  item: { type: mongoose.Schema.Types.ObjectId, required: true },  // Ref to Crop or Service
  quantity: { type: Number },  // For crops
  duration: { type: Number },  // Days for services
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);