const Lead = require('../models/Lead');

exports.createLead = async (req, res, next) => {
  try {
    const { name, email, phone, company, notes } = req.body;
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }
    const lead = new Lead({ name, email, phone, company, notes });
    await lead.save();
    res.status(201).json(lead);
  } catch (error) {
    next(error);
  }
};

exports.getLeads = async (req, res, next) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    next(error);
  }
};