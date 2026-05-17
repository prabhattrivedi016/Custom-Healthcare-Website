const mongoose = require('mongoose');

const pickMasterListSchema = new mongoose.Schema(
  {
    pickListId: {
      type: Number,
    },
    fieldName: {
      type: String,
      required: true,
    },
    fieldValue: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    key: {
      type: mongoose.Schema.Types.Mixed,
    },
    isActive: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model('pickMasterList', pickMasterListSchema);
