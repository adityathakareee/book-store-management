import express from 'express';
import { protect } from './auth.js';
import Order from '../models/Order.js';

const router = express.Router();

// @desc    Place a new order
// @route   POST /api/orders
// @access  Private
router.post('/', protect, async (req, res) => {
  const { items, shippingDetails, paymentMethod, totalAmount } = req.body;

  try {
    if (!items || items.length === 0 || !shippingDetails || !paymentMethod || !totalAmount) {
      return res.status(400).json({ message: 'Please provide all order details' });
    }

    const orderId = `ORDER-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = await Order.create({
      user: req.user._id,
      items,
      shippingDetails,
      paymentDetails: {
        method: paymentMethod,
        status: 'Paid',
        orderId,
      },
      totalAmount,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/my-orders
// @access  Private
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
