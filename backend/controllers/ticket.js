const ErrorResponse = require('../utils/errorResponse');
const Ticket = require('../models/Ticket');

// @desc      Get all tickets for a user or all if admin
// @route     GET /api/tickets
// @access    Private
exports.getTickets = async (req, res, next) => {
  try {
    let query;
    if (req.user.role === 'Admin') {
      query = Ticket.find().populate('user', 'name email');
    } else {
      query = Ticket.find({ user: req.user.id });
    }
    const tickets = await query;
    res.status(200).json({ success: true, count: tickets.length, data: tickets });
  } catch (err) {
    next(err);
  }
};

// @desc      Create a ticket
// @route     POST /api/tickets
// @access    Private
exports.createTicket = async (req, res, next) => {
  try {
    const { subject, description } = req.body;
    const ticket = await Ticket.create({
      user: req.user.id,
      subject,
      description
    });
    res.status(201).json({ success: true, data: ticket });
  } catch (err) {
    next(err);
  }
};

// @desc      Add message to ticket
// @route     POST /api/tickets/:id/messages
// @access    Private
exports.addMessage = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return next(new ErrorResponse(`Ticket not found`, 404));
    }
    
    // Check ownership or admin
    if (ticket.user.toString() !== req.user.id && req.user.role !== 'Admin') {
      return next(new ErrorResponse(`Not authorized to update this ticket`, 403));
    }

    ticket.messages.push({
      sender: req.user.id,
      text: req.body.text
    });

    await ticket.save();
    res.status(200).json({ success: true, data: ticket });
  } catch (err) {
    next(err);
  }
};

// @desc      Update ticket status
// @route     PUT /api/tickets/:id
// @access    Private/Admin
exports.updateTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, {
      status: req.body.status
    }, { new: true, runValidators: true });

    if (!ticket) return next(new ErrorResponse(`Ticket not found`, 404));
    res.status(200).json({ success: true, data: ticket });
  } catch (err) {
    next(err);
  }
};
