const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
    patient: String,
    doctor: String,
    date: String
});

module.exports = mongoose.model("Appointment", AppointmentSchema);