const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

router.post("/book", async (req, res) => {
    const app = new Appointment(req.body);
    await app.save();
    res.send("Appointment Booked");
});

router.get("/all", async (req, res) => {
    res.send(await Appointment.find());
});

module.exports = router;