const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema(
  {
    person: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Person",
      required: true,
    },
    source: {
      type: String,
      enum: ["LinkedIn", "Website", "Referral", "Campus", "Other"],
      required: true,
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Converted", "Dropped"],
      default: "New",
    },
    revenue: {
      type: Number,
      default: 0,
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", LeadSchema);
