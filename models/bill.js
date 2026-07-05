const mongoose = require("mongoose");

const BillSchema = new mongoose.Schema({
    patient: String,
    amount: Number,
    status: String
});

module.exports = mongoose.model("Bill", BillSchema);