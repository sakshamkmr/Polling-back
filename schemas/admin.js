const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const AdminSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 50,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    maxlength: 100,
  },
});

module.exports = mongoose.model("Admin", AdminSchema);
