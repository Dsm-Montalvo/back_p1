const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/reactnativeapp");

const personRoutes = require("./routes/personRoutes");
app.use("/api/persons", personRoutes);

app.listen(5000, () => console.log("Servidor corriendo en puerto 5000"));