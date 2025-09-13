const express = require("express");
const router = express.Router();
const Person = require("../models/Person");

// Calcular edad
function calculateAge(date) {
  const diff = Date.now() - date.getTime();
  const age = new Date(diff).getUTCFullYear() - 1970;
  return age;
}

// Obtener siguiente ID consecutivo
async function getNextId() {
  const last = await Person.findOne().sort({ id: -1 });
  return last ? last.id + 1 : 1;
}

// 📌 Crear registro
router.post("/", async (req, res) => {
  try {
    const { name, birthdate } = req.body;

    // Validaciones básicas
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      return res.status(400).json({ error: "El nombre no es válido" });
    }

    const birth = new Date(birthdate);
    const today = new Date();
    if (birth.toDateString() === today.toDateString()) {
      return res.status(400).json({ error: "La fecha no puede ser hoy" });
    }

    const age = calculateAge(birth);
    if (age < 0 || age > 120) {
      return res.status(400).json({ error: "Edad no válida" });
    }

    const id = await getNextId();

    const newPerson = new Person({
      id,
      name,
      birthdate,
      age,
      isAdult: age >= 18
    });

    await newPerson.save();
    res.json(newPerson);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Obtener todos
router.get("/", async (req, res) => {
  const people = await Person.find().sort({ id: 1 });
  res.json(people);
});

// 📌 Eliminar y reajustar IDs
router.delete("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  await Person.deleteOne({ id });

  const people = await Person.find().sort({ id: 1 });

  // Reasignar IDs consecutivos
  for (let i = 0; i < people.length; i++) {
    people[i].id = i + 1;
    await people[i].save();
  }

  res.json({ message: "Eliminado y IDs reajustados" });
});

// 📌 Actualizar
router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, birthdate } = req.body;

    if (!/^[a-zA-Z\s]+$/.test(name)) {
      return res.status(400).json({ error: "El nombre no es válido" });
    }

    const birth = new Date(birthdate);
    const age = calculateAge(birth);
    if (age < 0 || age > 120) {
      return res.status(400).json({ error: "Edad no válida" });
    }

    const updated = await Person.findOneAndUpdate(
      { id },
      { name, birthdate, age, isAdult: age >= 18 },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;