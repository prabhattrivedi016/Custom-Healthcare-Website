const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema(
  {
    adminId: {
      type: Number,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    userName: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      required: true,

      type: 'String',

      minLength: 8,

      regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,

      regexMessage:
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    },
    mobileNumber: {
      type: Number,
      required: true,
      min: [1, 'mobileNumber must be greater than 0'],
    },
    email: {
      type: String,
      required: true,
    },
    isActive: {
      type: Number,
      required: true,
    },
    roleCode: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    refreshToken: {
      type: String,
      default: null,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Admin', adminSchema);
