import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

// GET 
router.get("/", async (req, res) => {
  try {
    const sessions = await prisma.session.findMany();
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// GET using ID
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const session = await prisma.session.findUnique({
      where: { id },
    });

    if (!session) {
      return res.status(404).json({ error: "Session non trouvée" });
    }
    res.json(session);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const { dateDebut, dateFin, capacite, formationId, formateurId } = req.body;
    const newSession = await prisma.session.create({
      data: {
        dateDebut: new Date(dateDebut),
        dateFin: new Date(dateFin),
        capacite: Number(capacite),
        formationId: Number(formationId),
        formateurId: Number(formateurId),
      },
    });
    res.status(201).json(newSession);
  } catch (err) {
    res.status(400).json({ error: "Données invalides ou relation introuvable" });
  }
});

// PATCH 
router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = { ...req.body };

    if (data.dateDebut) data.dateDebut = new Date(data.dateDebut);
    if (data.dateFin) data.dateFin = new Date(data.dateFin);
    if (data.capacite) data.capacite = Number(data.capacite);
    if (data.formationId) data.formationId = Number(data.formationId);
    if (data.formateurId) data.formateurId = Number(data.formateurId);

    const updated = await prisma.session.update({
      where: { id },
      data,
    });
    res.json(updated);
  } catch (err) {
    res.status(404).json({ error: "Session non trouvée" });
  }
});

// DELETE 
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.session.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    res.status(404).json({ error: "Session non trouvée" });
  }
});

export default router;