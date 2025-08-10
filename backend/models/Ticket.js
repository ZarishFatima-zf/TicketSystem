const mongoose = require('mongoose');

const TicketSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'General' },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  status: { type: String, enum: ['In Progress', 'Done'], default: 'In Progress' },
  assignedTo: { type: String, default: 'Admin User' },
  createdAt: { type: Date, default: Date.now },
  comments: [{ text: String, author: String, createdAt: { type: Date, default: Date.now } }]
});

module.exports = mongoose.model('Ticket', TicketSchema);
