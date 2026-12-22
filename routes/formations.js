
import { Router } from "express";
import prisma from "../prisma.js";

const router = Router();

// GET /formations 
router.get("/", async (req, res, next) => {
  try {
    const { sort } = req.query;

    const formations = await prisma.formation.findMany({
      orderBy:
        sort === "duree"
          ? { duree: "asc" }
          : sort === "titre"
          ? { titre: "asc" }
          : undefined,

      include: {
        sessions: true,
      },
    });

    res.status(200).json(formations);
  } catch (err) {
    next(err);
  }
});

// GET /formations/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const formation = await prisma.formation.findUnique({
      where: { id },
      include: { sessions: true },
    });
    if (!formation) {
      return res.status(404).json({ error: "Formation not found" });
    }

    res.status(200).json(formation);
  } catch (err) {
    next(err);
  }
});

// POST 
router.post("/", async (req, res, next) => {
  try {
    const { titre, description, dureeHeures, prix } = req.body;
    if (!titre || !dureeHeures || prix === undefined) {
      return res.status(400).json({ error: "titre, dureeHeures, and prix are required" });
    }

    const newFormation = await prisma.formation.create({
      data: {
        titre,
        description: description || null,
        dureeHeures: Number(dureeHeures),
        prix: Number(prix),
      },
    });
    res.status(201).json(newFormation);
  } catch (err) {
    next(err);
  }
});

// PATCH 
router.patch("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const updated = await prisma.formation.update({
      where: { id },
      data: req.body,
    });
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    await prisma.formation.delete({ where: { id } });
    res.status(200).json({ message: "Formation deleted" });
  } catch (err) {
    next(err);
  }
});

export default router;