const DonationRequest = require('../models/DonationRequest');
const Item = require('../models/Item');

// @desc    Create donation request
// @route   POST /api/requests
exports.createRequest = async (req, res) => {
  try {
    const { itemId, message, reason } = req.body;

    if (!itemId || !message || !reason) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields' });
    }

    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    if (item.status !== 'Available') {
      return res.status(400).json({ success: false, message: 'This item is no longer available' });
    }

    // Can't request own item
    if (item.donor.toString() === req.user.id) {
      return res.status(400).json({ success: false, message: 'You cannot request your own item' });
    }

    // Check if user already has a pending/accepted request for this item
    const existingRequest = await DonationRequest.findOne({
      item: itemId,
      receiver: req.user.id,
      status: { $in: ['Pending', 'Accepted'] }
    });

    if (existingRequest) {
      return res.status(400).json({ success: false, message: 'You already have an active request for this item' });
    }

    const donationRequest = await DonationRequest.create({
      item: itemId,
      donor: item.donor,
      receiver: req.user.id,
      message,
      reason
    });

    await donationRequest.populate([
      { path: 'item', select: 'title image category status' },
      { path: 'donor', select: 'name email' },
      { path: 'receiver', select: 'name email' }
    ]);

    res.status(201).json({ success: true, request: donationRequest });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get my sent requests (receiver)
// @route   GET /api/requests/my-requests
exports.getMyRequests = async (req, res) => {
  try {
    const requests = await DonationRequest.find({ receiver: req.user.id })
      .populate('item', 'title image category status condition city')
      .populate('donor', 'name email city phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, requests });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get received requests (donor)
// @route   GET /api/requests/received
exports.getReceivedRequests = async (req, res) => {
  try {
    const requests = await DonationRequest.find({ donor: req.user.id })
      .populate('item', 'title image category status condition city')
      .populate('receiver', 'name email city phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, requests });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get single request
// @route   GET /api/requests/:id
exports.getRequest = async (req, res) => {
  try {
    const request = await DonationRequest.findById(req.params.id)
      .populate('item', 'title image category status condition city location description')
      .populate('donor', 'name email city phone')
      .populate('receiver', 'name email city phone');

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // Only donor, receiver or admin can view
    if (request.donor._id.toString() !== req.user.id && 
        request.receiver._id.toString() !== req.user.id && 
        req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, request });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Accept request
// @route   PUT /api/requests/:id/accept
exports.acceptRequest = async (req, res) => {
  try {
    const request = await DonationRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // Only the donor can accept
    if (request.donor.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (request.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'This request is no longer pending' });
    }

    // Check if item is still available
    const item = await Item.findById(request.item);
    if (!item || item.status !== 'Available') {
      return res.status(400).json({ success: false, message: 'Item is no longer available' });
    }

    // Accept this request
    request.status = 'Accepted';
    await request.save();

    // Reserve the item
    item.status = 'Reserved';
    await item.save();

    // Reject all other pending requests for this item
    await DonationRequest.updateMany(
      { item: request.item, _id: { $ne: request._id }, status: 'Pending' },
      { status: 'Rejected' }
    );

    await request.populate([
      { path: 'item', select: 'title image category status' },
      { path: 'donor', select: 'name email' },
      { path: 'receiver', select: 'name email' }
    ]);

    res.json({ success: true, request });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Reject request
// @route   PUT /api/requests/:id/reject
exports.rejectRequest = async (req, res) => {
  try {
    const request = await DonationRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    if (request.donor.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (request.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'This request is no longer pending' });
    }

    request.status = 'Rejected';
    await request.save();

    await request.populate([
      { path: 'item', select: 'title image category status' },
      { path: 'receiver', select: 'name email' }
    ]);

    res.json({ success: true, request });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Cancel request (by receiver)
// @route   PUT /api/requests/:id/cancel
exports.cancelRequest = async (req, res) => {
  try {
    const request = await DonationRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    if (request.receiver.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (request.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'Only pending requests can be cancelled' });
    }

    request.status = 'Cancelled';
    await request.save();

    res.json({ success: true, request });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Complete donation
// @route   PUT /api/requests/:id/complete
exports.completeRequest = async (req, res) => {
  try {
    const request = await DonationRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    if (request.donor.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (request.status !== 'Accepted') {
      return res.status(400).json({ success: false, message: 'Only accepted requests can be completed' });
    }

    // Update request status
    request.status = 'Completed';
    await request.save();

    // Update item status to Donated
    await Item.findByIdAndUpdate(request.item, { status: 'Donated' });

    await request.populate([
      { path: 'item', select: 'title image category status' },
      { path: 'receiver', select: 'name email' }
    ]);

    res.json({ success: true, request });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
