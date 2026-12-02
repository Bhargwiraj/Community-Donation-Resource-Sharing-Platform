const User = require('../models/User');
const Item = require('../models/Item');
const DonationRequest = require('../models/DonationRequest');

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalDonors = await User.countDocuments({ role: 'donor' });
    const totalReceivers = await User.countDocuments({ role: 'receiver' });
    const totalItems = await Item.countDocuments();
    const availableItems = await Item.countDocuments({ status: 'Available' });
    const reservedItems = await Item.countDocuments({ status: 'Reserved' });
    const donatedItems = await Item.countDocuments({ status: 'Donated' });
    const totalRequests = await DonationRequest.countDocuments();
    const pendingRequests = await DonationRequest.countDocuments({ status: 'Pending' });
    const completedDonations = await DonationRequest.countDocuments({ status: 'Completed' });

    const recentItems = await Item.find().populate('donor', 'name').sort({ createdAt: -1 }).limit(5);
    const recentRequests = await DonationRequest.find()
      .populate('item', 'title')
      .populate('receiver', 'name')
      .populate('donor', 'name')
      .sort({ createdAt: -1 }).limit(5);

    res.json({
      success: true,
      stats: { totalUsers, totalDonors, totalReceivers, totalItems, availableItems, reservedItems, donatedItems, totalRequests, pendingRequests, completedDonations },
      recentItems,
      recentRequests
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    if (user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Cannot delete admin user' });
    }
    // Delete user's items and requests
    await Item.deleteMany({ donor: user._id });
    await DonationRequest.deleteMany({ $or: [{ donor: user._id }, { receiver: user._id }] });
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get all items (admin)
// @route   GET /api/admin/items
exports.getAllItems = async (req, res) => {
  try {
    const items = await Item.find().populate('donor', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete item (admin)
// @route   DELETE /api/admin/items/:id
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }
    await DonationRequest.deleteMany({ item: item._id });
    const fs = require('fs');
    const path = require('path');
    if (item.image) {
      const imgPath = path.join(__dirname, '..', item.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }
    await Item.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get all requests (admin)
// @route   GET /api/admin/requests
exports.getAllRequests = async (req, res) => {
  try {
    const requests = await DonationRequest.find()
      .populate('item', 'title category status')
      .populate('donor', 'name email')
      .populate('receiver', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, requests });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
