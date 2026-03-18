const Razorpay = require('razorpay');
const crypto = require('crypto');
const ErrorResponse = require('../utils/errorResponse');
const Payment = require('../models/Payment');
const MembershipPlan = require('../models/MembershipPlan');
const Membership = require('../models/Membership');

// Initialize razorpay instance
const getRazorpayInstance = () => {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'test_key',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'test_secret'
  });
};

// @desc      Create an order (Initialize payment)
// @route     POST /api/payment/create-order
// @access    Private
exports.createOrder = async (req, res, next) => {
  try {
    const { planId } = req.body;
    const plan = await MembershipPlan.findById(planId);

    if (!plan) return next(new ErrorResponse('Plan not found', 404));

    const amount = plan.price * 100; // Razorpay expects amount in paise

    const instance = getRazorpayInstance();

    const options = {
      amount, 
      currency: "INR",
      receipt: `receipt_${req.user.id}_${Date.now()}`
    };

    const order = await instance.orders.create(options);

    if (!order) return next(new ErrorResponse('Error creating order', 500));

    // Save preliminary payment record
    const payment = await Payment.create({
      user: req.user.id,
      membershipPlan: plan._id,
      amount: plan.price,
      gatewayOrderId: order.id,
      status: 'Pending'
    });

    res.status(200).json({ success: true, data: order, paymentId: payment._id });
  } catch (err) {
    next(err);
  }
};

// @desc      Verify payment signature
// @route     POST /api/payment/verify
// @access    Private
exports.verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || 'test_secret')
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (!isAuthentic) {
      await Payment.findByIdAndUpdate(paymentId, { status: 'Failed' });
      return next(new ErrorResponse('Invalid Payment Signature', 400));
    }

    // Success flow
    const payment = await Payment.findById(paymentId).populate('membershipPlan');
    payment.status = 'Success';
    payment.gatewayTransactionId = razorpay_payment_id;
    payment.gatewaySignature = razorpay_signature;
    await payment.save();

    // Calculate dates
    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + payment.membershipPlan.durationInMonths);

    // Create Membership record
    const membership = await Membership.create({
      user: req.user.id,
      plan: payment.membershipPlan._id,
      startDate,
      endDate,
      status: 'Active'
    });

    res.status(200).json({ success: true, message: 'Payment verified and membership activated', membership });
  } catch (err) {
    next(err);
  }
};
