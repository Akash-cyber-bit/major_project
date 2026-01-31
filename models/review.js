const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
  comment: String,
  rating: {
    type: Number,
    min: 1,
    max: 5,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },

  });

  module.exports = mongoose.model("Review", reviewSchema); // 🔥 MOST IMPORTANT
// const mongoose = require("mongoose");

// const reviewSchema = new mongoose.Schema({
//   rating: {
//     type: Number,
//     min: 1,
//     max: 5,
//     required: true
//   },
//   comment: {
//     type: String,
//     required: true
//   }
// });

// module.exports = mongoose.model("Review", reviewSchema);
