const mongoose = require('mongoose');

const MembershipSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  plan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MembershipPlan',
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['Active', 'Expired', 'Cancelled'],
    default: 'Active'
  }
}, { timestamps: true });

// Virtual to check if membership is expired dynamically
MembershipSchema.virtual('isExpired').get(function() {
  return Date.now() > this.endDate;
});

module.exports = mongoose.model('Membership', MembershipSchema);
