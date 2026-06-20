const mongoose = require("mongoose");

const enquerySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
      lowercase: true,
    },

    whatsno: {
      type: String,
      trim: true,
    },

    country: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    // 🛒 NEW: Products / Cart / Favorites
    products: [
      {
        productId: {
          type: String,
        },

        title: {
          type: String,
        },

        price: {
          type: Number,
        },

        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],

    // 💰 Total price (optional but useful)
    totalAmount: {
      type: Number,
      default: 0,
    },

    // 📦 Order status (optional future use)
    status: {
      type: String,
      default: "pending", // pending | confirmed | delivered
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("E-Data-Response", enquerySchema);