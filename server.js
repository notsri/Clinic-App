const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/clinic';
mongoose.connect(mongoUri)
  .then(() => console.log(`MongoDB connected: ${mongoUri}`))
  .catch(err => console.error('MongoDB error:', err));

const Appointment = require('./models/Appointment');

app.post('/api/appointments', async (req, res) => {
  try {
    const bookingId = req.body.bookingId || `HL-${Math.floor(100000 + Math.random() * 900000)}`;
    const appointmentData = { ...req.body, bookingId };
    const appointment = new Appointment(appointmentData);
    await appointment.save();
    console.log(`Appointment created: ${appointment._id}, BookingId: ${bookingId}`);
    res.status(201).json({ message: 'Appointment booked successfully!', appointment });
  } catch (err) {
    console.error('POST error:', err.message);
    res.status(400).json({ error: 'Failed to book appointment' });
  }
});

app.get('/api/appointments', async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    console.error('GET all error:', err.message);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
});

app.get('/api/appointments/:id', async (req, res) => {
  try {
    const id = req.params.id;
    let appointment = null;

    // First try to find by bookingId (exact match)
    appointment = await Appointment.findOne({ bookingId: id });
    if (appointment) {
      console.log(`Found appointment by bookingId: ${id}`);
      return res.json(appointment);
    }

    // Then try to find by MongoDB _id (if valid ObjectId format)
    if (mongoose.Types.ObjectId.isValid(id)) {
      appointment = await Appointment.findById(id);
      if (appointment) {
        console.log(`Found appointment by _id: ${id}`);
        return res.json(appointment);
      }
    }

    console.log(`Appointment not found: ${id}`);
    res.status(404).json({ error: 'Appointment not found' });
  } catch (err) {
    console.error('GET by id error:', err.message);
    res.status(400).json({ error: 'Failed to load appointment' });
  }
});

app.put('/api/appointments/:id', async (req, res) => {
  try {
    const id = req.params.id;
    let appointment = null;

    // Try to find and update by bookingId or _id
    if (mongoose.Types.ObjectId.isValid(id)) {
      appointment = await Appointment.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    }
    
    if (!appointment) {
      appointment = await Appointment.findOneAndUpdate({ bookingId: id }, req.body, { new: true, runValidators: true });
    }

    if (!appointment) {
      console.log(`Appointment not found for update: ${id}`);
      return res.status(404).json({ error: 'Appointment not found' });
    }

    console.log(`Appointment updated: ${id}`);
    res.json({ message: 'Appointment updated successfully!', appointment });
  } catch (err) {
    console.error('PUT error:', err.message);
    res.status(400).json({ error: 'Failed to update appointment' });
  }
});

app.delete('/api/appointments/:id', async (req, res) => {
  try {
    const id = req.params.id;
    let appointment = null;

    // Try to find and delete by bookingId or _id
    if (mongoose.Types.ObjectId.isValid(id)) {
      appointment = await Appointment.findByIdAndDelete(id);
    }
    
    if (!appointment) {
      appointment = await Appointment.findOneAndDelete({ bookingId: id });
    }

    if (!appointment) {
      console.log(`Appointment not found for deletion: ${id}`);
      return res.status(404).json({ error: 'Appointment not found' });
    }

    console.log(`Appointment cancelled: ${id}`);
    res.json({ message: 'Appointment cancelled successfully!' });
  } catch (err) {
    console.error('DELETE error:', err.message);
    res.status(400).json({ error: 'Failed to cancel appointment' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));