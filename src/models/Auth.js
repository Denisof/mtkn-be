const mongoose = require('mongoose');

// Auth schema
const authSchema = new mongoose.Schema({
  address: { type: String, required: true, unique: false, match: /^0x[a-fA-F0-9]{40}$/ },
  nonce: { type: String, required: true, unique: true},
  revoked: { type: Boolean, default: false },
  authenticated: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Auth = mongoose.model('Auth', authSchema);

module.exports = Auth;
