const Lead = require("../models/lead");

// GET all leads
exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().populate("person");
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE lead
exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.json(lead);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// UPDATE lead
exports.updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(lead);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE lead
exports.deleteLead = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: "Lead deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
