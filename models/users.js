const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
 gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },

  hasAnAtmCard: {
    type: Boolean,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },


},
 { timestamps: true }
);

const User = mongoose.model('User', userSchema);
module.exports = User;