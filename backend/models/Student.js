const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const stdSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  rollNo: {
    type: Number,
    required: true
  },
  marks: {
    type: Number,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  }
});

stdSchema.pre("save", async function(next) {
  try {
    if (!this.isModified("password")) {
      return next();
    }
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (err) {
    console.log(err);
  }
});

module.exports = mongoose.model("Student", stdSchema);