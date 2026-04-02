const express = require('express');
const router = express.Router();
const Order = require('../models/order');
const { protect } = require('../middleware/authMiddleware');
// Create a new order
const createOrder = async (req, res) => {
    try {
        const order = new Order({
            user: req.user.id,
            orderItems: req.body.orderItems, 
            totalAmount: req.body.totalAmount
        });

        const savedOrder = await order.save();
        res.status(201).json(savedOrder);

    } catch (error) {
        res.status(500).json({
            message: "Failed to create order",
            error: error.message
        });
    }
};


// Get all orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate({
        path: 'user',
        select: 'name email'
      })
      .populate({
        path: 'orderItems.product',
        select: 'name price'
      })
      

    if (!orders || orders.length === 0) {
      return res.status(404).json({
        message: "No orders found"
      });
    }

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });

  } catch (error) {
    console.error("Order Fetch Error:", error); // ✅ debug log

    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message
    });
  }
};


module.exports = {
    createOrder,
    getAllOrders
};