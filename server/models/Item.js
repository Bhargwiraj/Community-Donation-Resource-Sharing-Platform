const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Please add a title'], trim: true },
  description: { type: String, required: [true, 'Please add a description'] },
  category: { type: String, required: [true, 'Please select a category'], enum: ['Books', 'Clothes', 'Stationery', 'Household', 'Electronics', 'Toys', 'Other'] },
  condition: { type: String, required: [true, 'Please select condition'], enum: ['New', 'Like New', 'Good', 'Usable'] },
  image: { type: String, default: '' },
  location: { type: String, required: [true, 'Please add a location'] },
  city: { type: String, required: [true, 'Please add a city'] },
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['Available', 'Reserved', 'Donated'], default: 'Available' }
}, { timestamps: true });

itemSchema.index({ category: 1 });
itemSchema.index({ city: 1 });
itemSchema.index({ status: 1 });
itemSchema.index({ donor: 1 });

module.exports = mongoose.model('Item', itemSchema);
