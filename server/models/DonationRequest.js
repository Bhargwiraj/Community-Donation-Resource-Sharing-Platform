const mongoose = require('mongoose');

const donationRequestSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: [true, 'Please add a message'] },
  reason: { type: String, required: [true, 'Please add a reason'] },
  status: { type: String, enum: ['Pending', 'Accepted', 'Rejected', 'Cancelled', 'Completed'], default: 'Pending' }
}, { timestamps: true });

donationRequestSchema.index({ item: 1 });
donationRequestSchema.index({ donor: 1 });
donationRequestSchema.index({ receiver: 1 });
donationRequestSchema.index({ status: 1 });

module.exports = mongoose.model('DonationRequest', donationRequestSchema);
