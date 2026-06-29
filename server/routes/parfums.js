const express = require("express");
const router = express.Router();
const Parfum = require("../models/Parfum");

// GET /api/parfums -> récupérer tous les parfums
router.get("/", async (req, res) => {
  try {
    const parfums = await Parfum.find().sort({ createdAt: -1 });
    res.json(parfums);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/parfums/:id -> récupérer un parfum précis
router.get("/:id", async (req, res) => {
  try {
    const parfum = await Parfum.findById(req.params.id);
    if (!parfum) {
      return res.status(404).json({ message: "Parfum introuvable" });
    }
    res.json(parfum);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/parfums -> créer un nouveau parfum
router.post("/", async (req, res) => {
  try {
    const { nom, marque, prix, description } = req.body;
    const nouveauParfum = new Parfum({ nom, marque, prix, description });
    const parfumSauvegarde = await nouveauParfum.save();
    res.status(201).json(parfumSauvegarde);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/parfums/:id -> mettre à jour un parfum
router.put("/:id", async (req, res) => {
  try {
    const parfum = await Parfum.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!parfum) {
      return res.status(404).json({ message: "Parfum introuvable" });
    }
    res.json(parfum);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/parfums/:id -> supprimer un parfum
router.delete("/:id", async (req, res) => {
  try {
    const parfum = await Parfum.findByIdAndDelete(req.params.id);
    if (!parfum) {
      return res.status(404).json({ message: "Parfum introuvable" });
    }
    res.json({ message: "Parfum supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
