const mongoose = require("mongoose");

const PersonSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true }, // ID consecutivo
  name: { type: String, required: true },
  birthdate: { type: Date, required: true },
  age: { type: Number, required: true },
  isAdult: { type: Boolean, required: true }
});

module.exports = mongoose.model("Person", PersonSchema);