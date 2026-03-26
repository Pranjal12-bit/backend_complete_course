import mongoose from "mongoose";
const cartItemSchema = new mongoose.Schema({
  productId: {
    typeof: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    require: true,
  },
  title: {
    type: String,
    require: true,
  },
  price: {
    type: Number,
    reuire: true,
  },
  qty: {
    type: Number,
    reuire: true,
  },
});
const cartSchema = new mongoose.Schema({
  userId: {
    typeof: mongoose.Schema.Types.ObjectId,
    ref: "User",
    require: true,
  },
  items: [cartItemSchema],
});
