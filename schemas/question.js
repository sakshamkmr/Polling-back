const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const QuestionSchema = new Schema({
  QuestionText: {
    type: String,
    required: true,
    trim: true,
  },
  Options: {
    type: [String],
    required: true,
    validate: {
      validator: function (v) {
        return v.length >= 2 && v.length <= 5; // At least 2 and at most 5 options
      },
      message: "Options must contain between 2 and 5 items.",
    },
  },
  CreatedBy: {
    type: Schema.Types.ObjectId,
    ref: "Admin",
    required: true,
  },
  StartTime: {
    type: Date,
    required: true,
  },
  Duration: {
    type: Number,
    required: true,
    min: 1, // Duration must be at least 1 minute
  },
  status: {
    type: String,
    enum: ["active", "upcoming", "past"],
    required: true,
  },
});

module.exports = mongoose.model("Question", QuestionSchema);
