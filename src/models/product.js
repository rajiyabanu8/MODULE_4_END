const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true
    },
    description: {
      type: String
    },
    category: {
      type: String,
      required: true
    },
    stock: {
      type: Number,
      default: 0
    },
    brand: {
      type: String
    },
    rating: {
      type: Number,
      default: 0
    },
    numReviews: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true 
  }
);


module.exports = mongoose.model("Product", productSchema);