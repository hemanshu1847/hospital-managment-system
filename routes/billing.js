const express = require("express");
const router = express.Router();
const Bill = require("../models/Bill");

router.post("/add", async (req, res) => {
    const bill = new Bill(req.body);
    await bill.save();
    res.send("Bill Generated");
});

router.get("/all", async (req, res) => {
    res.send(await Bill.find());
});

module.exports = router;