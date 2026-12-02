const express = require('express');
const router = express.Router();
const { createRequest, getMyRequests, getReceivedRequests, getRequest, acceptRequest, rejectRequest, cancelRequest, completeRequest } = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('receiver'), createRequest);
router.get('/my-requests', protect, getMyRequests);
router.get('/received', protect, authorize('donor'), getReceivedRequests);
router.get('/:id', protect, getRequest);
router.put('/:id/accept', protect, authorize('donor'), acceptRequest);
router.put('/:id/reject', protect, authorize('donor'), rejectRequest);
router.put('/:id/cancel', protect, authorize('receiver'), cancelRequest);
router.put('/:id/complete', protect, authorize('donor'), completeRequest);

module.exports = router;
