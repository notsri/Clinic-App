const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true },
  phone:     { type: String, required: true },
  age:       { type: Number, required: true },
  doctor:    { type: String, required: true },
  date:      { type: String, required: true },
  time:      { type: String, required: true },
  service:   { type: String, required: true },
  notes:     { type: String, default: '' },
  bookingId: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);