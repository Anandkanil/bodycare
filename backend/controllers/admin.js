const ErrorResponse = require('../utils/errorResponse');
const User = require('../models/User');
const MembershipPlan = require('../models/MembershipPlan');

// @desc      Get all users
// @route     GET /api/admin/users
// @access    Private/Admin
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (err) {
    next(err);
  }
};

// @desc      Update user status (Approve/Reject)
// @route     PUT /api/admin/users/:id/status
// @access    Private/Admin
exports.updateUserStatus = async (req, res, next) => {
  try {
    let user = await User.findById(req.params.id);

    if (!user) {
      return next(new ErrorResponse(`User not found with id of ${req.params.id}`, 404));
    }

    const { status } = req.body;
    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
      return next(new ErrorResponse(`Invalid status: ${status}`, 400));
    }

    user.status = status;
    await user.save();

    res.status(200).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// @desc      Create membership plan
// @route     POST /api/admin/plans
// @access    Private/Admin
exports.createPlan = async (req, res, next) => {
  try {
    const plan = await MembershipPlan.create(req.body);
    res.status(201).json({ success: true, data: plan });
  } catch (err) {
    next(err);
  }
};

// @desc      Get all plans
// @route     GET /api/admin/plans
// @access    Public
exports.getPlans = async (req, res, next) => {
  try {
    const plans = await MembershipPlan.find();
    res.status(200).json({ success: true, count: plans.length, data: plans });
  } catch (err) {
    next(err);
  }
};

// @desc      Update plan
// @route     PUT /api/admin/plans/:id
// @access    Private/Admin
exports.updatePlan = async (req, res, next) => {
  try {
    const plan = await MembershipPlan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!plan) return next(new ErrorResponse(`Plan not found`, 404));
    res.status(200).json({ success: true, data: plan });
  } catch (err) {
    next(err);
  }
};

// @desc      Delete plan
// @route     DELETE /api/admin/plans/:id
// @access    Private/Admin
exports.deletePlan = async (req, res, next) => {
  try {
    const plan = await MembershipPlan.findByIdAndDelete(req.params.id);
    if (!plan) return next(new ErrorResponse(`Plan not found`, 404));
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};
