const mongoose = require('mongoose');

const MembershipPlanSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a plan name']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  durationInMonths: {
    type: Number,
    required: [true, 'Please specify duration in months'],
    min: 1
  },
  price: {
    type: Number,
    required: [true, 'Please add a price']
  },
  features: {
    type: [String],
    default: []
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('MembershipPlan', MembershipPlanSchema);
