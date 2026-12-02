const express = require('express');
const router = express.Router();
const { createItem, getItems, getItem, updateItem, deleteItem, getMyItems } = require('../controllers/itemController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', getItems);
router.get('/my-items', protect, authorize('donor'), getMyItems);
router.get('/:id', getItem);

// Protected routes
router.post('/', protect, authorize('donor'), upload.single('image'), createItem);
router.put('/:id', protect, authorize('donor', 'admin'), upload.single('image'), updateItem);
router.delete('/:id', protect, authorize('donor', 'admin'), deleteItem);

module.exports = router;
