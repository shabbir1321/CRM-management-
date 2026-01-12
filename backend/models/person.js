// models/Person.js
const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  details: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Person", personSchema);
