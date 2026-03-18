const express = require('express');
const { getTickets, createTicket, addMessage, updateTicket } = require('../controllers/ticket');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getTickets)
  .post(createTicket);

router.route('/:id/messages')
  .post(addMessage);

router.route('/:id')
  .put(authorize('Admin'), updateTicket);

module.exports = router;
