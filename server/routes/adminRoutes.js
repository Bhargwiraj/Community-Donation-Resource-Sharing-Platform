const express = require('express');
const router = express.Router();
const { getDashboard, getUsers, deleteUser, getAllItems, deleteItem, getAllRequests } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/dashboard', getDashboard);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.get('/items', getAllItems);
router.delete('/items/:id', deleteItem);
router.get('/requests', getAllRequests);

module.exports = router;
