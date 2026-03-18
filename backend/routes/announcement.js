const express = require('express');
const { getAnnouncements, createAnnouncement, deleteAnnouncement } = require('../controllers/announcement');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getAnnouncements)
  .post(authorize('Admin'), createAnnouncement);

router.route('/:id')
  .delete(authorize('Admin'), deleteAnnouncement);

module.exports = router;
