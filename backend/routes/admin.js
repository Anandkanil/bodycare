const express = require('express');
const { getUsers, updateUserStatus, createPlan, getPlans, updatePlan, deletePlan } = require('../controllers/admin');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/plans').get(getPlans); // Publicly accessible to see plans

// From here, Admin only
router.use(protect);
router.use(authorize('Admin'));

router.route('/users').get(getUsers);
router.route('/users/:id/status').put(updateUserStatus);

router.route('/plans')
  .post(createPlan);

router.route('/plans/:id')
  .put(updatePlan)
  .delete(deletePlan);

module.exports = router;
