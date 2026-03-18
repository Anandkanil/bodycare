const ErrorResponse = require('../utils/errorResponse');
const Announcement = require('../models/Announcement');

// @desc      Get all announcements
// @route     GET /api/announcements
// @access    Private
exports.getAnnouncements = async (req, res, next) => {
  try {
    const announcements = await Announcement.find().sort('-createdAt').populate('author', 'name');
    res.status(200).json({ success: true, count: announcements.length, data: announcements });
  } catch (err) {
    next(err);
  }
};

// @desc      Create announcement
// @route     POST /api/announcements
// @access    Private/Admin
exports.createAnnouncement = async (req, res, next) => {
  try {
    req.body.author = req.user.id;
    const announcement = await Announcement.create(req.body);
    res.status(201).json({ success: true, data: announcement });
  } catch (err) {
    next(err);
  }
};

// @desc      Delete announcement
// @route     DELETE /api/announcements/:id
// @access    Private/Admin
exports.deleteAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    if (!announcement) return next(new ErrorResponse(`Not found`, 404));
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    next(err);
  }
};
