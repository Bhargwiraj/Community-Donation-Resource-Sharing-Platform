const Item = require('../models/Item');
const DonationRequest = require('../models/DonationRequest');
const path = require('path');
const fs = require('fs');

// @desc    Create item
// @route   POST /api/items
exports.createItem = async (req, res) => {
  try {
    const { title, description, category, condition, location, city } = req.body;
    
    if (!title || !description || !category || !condition || !location || !city) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields' });
    }

    const itemData = { title, description, category, condition, location, city, donor: req.user.id };
    
    if (req.file) {
      itemData.image = '/uploads/' + req.file.filename;
    }

    const item = await Item.create(itemData);
    await item.populate('donor', 'name email city');

    res.status(201).json({ success: true, item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get all items (with search, filter, pagination)
// @route   GET /api/items
exports.getItems = async (req, res) => {
  try {
    const { search, category, city, condition, status, sort, page = 1, limit = 12 } = req.query;
    
    const query = {};
    
    // Default to only available items for public
    if (status) {
      query.status = status;
    } else {
      query.status = 'Available';
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }

    if (condition) {
      query.condition = condition;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    if (sort === 'title') sortOption = { title: 1 };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Item.countDocuments(query);
    
    const items = await Item.find(query)
      .populate('donor', 'name email city')
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      items,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get single item
// @route   GET /api/items/:id
exports.getItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('donor', 'name email city phone');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }
    res.json({ success: true, item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Update item
// @route   PUT /api/items/:id
exports.updateItem = async (req, res) => {
  try {
    let item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    // Check ownership
    if (item.donor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this item' });
    }

    const updateData = { ...req.body };
    if (req.file) {
      // Delete old image if exists
      if (item.image) {
        const oldPath = path.join(__dirname, '..', item.image);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }
      updateData.image = '/uploads/' + req.file.filename;
    }

    item = await Item.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true }).populate('donor', 'name email city');

    res.json({ success: true, item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    if (item.donor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this item' });
    }

    // Delete associated requests
    await DonationRequest.deleteMany({ item: item._id });

    // Delete image file
    if (item.image) {
      const imgPath = path.join(__dirname, '..', item.image);
      if (fs.existsSync(imgPath)) {
        fs.unlinkSync(imgPath);
      }
    }

    await Item.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Item deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get my items (donor)
// @route   GET /api/items/my-items
exports.getMyItems = async (req, res) => {
  try {
    const items = await Item.find({ donor: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
