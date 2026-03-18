const ErrorResponse = require('../utils/errorResponse');
const User = require('../models/User');
const Membership = require('../models/Membership');

// @desc      Get logged in user profile
// @route     GET /api/member/profile
// @access    Private
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// @desc      Update logged in user profile
// @route     PUT /api/member/profile
// @access    Private
exports.updateProfile = async (req, res, next) => {
  try {
    const fieldsToUpdate = {
      name: req.body.name,
      phoneNumber: req.body.phoneNumber,
      address: req.body.address
    };
    const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
      new: true,
      runValidators: true
    });
    res.status(200).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// @desc      Get active membership
// @route     GET /api/member/membership
// @access    Private
exports.getMyMembership = async (req, res, next) => {
  try {
    const mems = await Membership.find({ user: req.user.id })
      .populate('plan')
      .sort('-createdAt');
    res.status(200).json({ success: true, count: mems.length, data: mems });
  } catch (err) {
    next(err);
  }
};
