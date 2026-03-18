const express = require('express');
const { getProfile, updateProfile, getMyMembership } = require('../controllers/member');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/profile')
  .get(getProfile)
  .put(updateProfile);

router.route('/membership')
  .get(getMyMembership);

module.exports = router;
