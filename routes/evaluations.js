import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

// List
router.get("/", (req, res, next) => {
  prisma.evaluation.findMany()
    .then((liste) => {
      res.json(liste);
    })
    .catch(next);
});


router.get("/:id", (req, res, next) => {
  prisma.evaluation.findUnique({
    where: { id: Number(req.params.id) },
  })
    .then((evaluation) => {
      if (!evaluation) {
        return res.status(404).json({ erreur: "Évaluation introuvable" });
      }
      res.json(evaluation);
    })
    .catch(next);
});

// Creat
router.post("/", (req, res, next) => {
  const { note, inscriptionId } = req.body;
  if (note === undefined || note < 0 || note > 20 || !inscriptionId) {
    return res.status(400).json({ erreur: "Données invalides" });
  }
  prisma.evaluation.create({
    data: { note, inscriptionId },
  })
    .then((evaluation) => {
      res.status(201).json(evaluation);
    })
    .catch(next);
});


router.patch("/:id", (req, res, next) => {
  const { note, inscriptionId } = req.body;
  if (note < 0 || note > 20) {
    return res.status(400).json({ erreur: "Données invalides" });
  }
  prisma.evaluation.update({
    where: { id: Number(req.params.id) },
    data: { note, inscriptionId },
  })
    .then((evaluation) => {
      res.json(evaluation);
    })
    .catch(next);
});


router.delete("/:id", (req, res, next) => {
  prisma.evaluation.delete({
    where: { id: Number(req.params.id) },
  })
    .then(() => {
      res.json({ message: "Suppression réussie" });
    })
    .catch(next);
});

export default router;
