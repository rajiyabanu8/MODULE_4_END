const express = require('express');
const router = express.Router();
const { createOrder, getAllOrders} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
// Create a new order
router.post("/createorder", protect,createOrder);
// Get all orders
router.get("/getorders", protect, getAllOrders);
module.exports = router;
