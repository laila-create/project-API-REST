import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

// GET 
router.get("/", async (req, res) => {
  try {
    const inscriptions = await prisma.inscription.findMany();
    res.json(inscriptions);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// GET
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const inscription = await prisma.inscription.findUnique({
      where: { id },
    });

    if (!inscription) {
      return res.status(404).json({ error: "Inscription non trouvée" });
    }
    res.json(inscription);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// POST 
router.post("/", async (req, res) => {
  try {
    const { etudiantId, sessionId, statut } = req.body;
    const newInscription = await prisma.inscription.create({
      data: {
        etudiantId: Number(etudiantId),
        sessionId: Number(sessionId),
        statut,
      },
    });
    res.status(201).json(newInscription);
  } catch (err) {
    res.status(400).json({ error: "Données invalides ou relation introuvable" });
  }
});

// PATCH 
router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const updated = await prisma.inscription.update({
      where: { id },
      data: req.body,
    });
    res.json(updated);
  } catch (err) {
    res.status(404).json({ error: "Inscription non trouvée" });
  }
});

// DELETE 
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.inscription.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    res.status(404).json({ error: "Inscription non trouvée" });
  }
});

export default router;