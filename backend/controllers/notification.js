const ErrorResponse = require('../utils/errorResponse');
const Notification = require('../models/Notification');

// @desc      Get logged in user notifications
// @route     GET /api/notifications
// @access    Private
exports.getNotifications = async (req, res, next) => {
  try {
    // Notifications that are for the user, or global (user: null)
    const notifications = await Notification.find({
      $or: [{ user: req.user.id }, { user: null }]
    }).sort('-createdAt');
    res.status(200).json({ success: true, count: notifications.length, data: notifications });
  } catch (err) {
    next(err);
  }
};

// @desc      Mark notification as read
// @route     PUT /api/notifications/:id/read
// @access    Private
exports.markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findOne({ _id: req.params.id, user: req.user.id });
    if (!notification) return next(new ErrorResponse(`Not found`, 404));

    notification.isRead = true;
    await notification.save();
    res.status(200).json({ success: true, data: notification });
  } catch (err) {
    next(err);
  }
};
