const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");

router.post("/add", async (req, res) => {
    const patient = new Patient(req.body);
    await patient.save();
    res.send("Patient Added");
});

router.get("/all", async (req, res) => {
    const data = await Patient.find();
    res.send(data);
});

module.exports = router;