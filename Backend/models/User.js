const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['farmer', 'consumer', 'service_provider', 'laborer'], required: true },
  location: { type: String },  // Simple string for now; can add geo later
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);