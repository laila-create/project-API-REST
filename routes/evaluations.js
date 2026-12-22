const express = require("express");
const prisma = require("../prisma");

const router = express.Router();

// Liste
router.get("/", (req, res, next) => {
  prisma.evaluation.findMany()
    .then((liste) => {
      res.json(liste);
    })
    .catch(next);
});

// Détail
router.get("/:id", (req, res, next) => {
  prisma.evaluation.findUnique({
    where: { id: Number(req.params.id) },
  })
    .then((evaluation) => {
      if (!evaluation) {
        return res.status(404).json({ erreur: "Evaluation not found" });
      }
      res.json(evaluation);
    })
    .catch(next);
});

// Crrate
router.post("/", (req, res, next) => {
  const { note, inscriptionId } = req.body;
  if (note === undefined || note < 0 || note > 20 || !inscriptionId) {
    return res.status(400).json({ erreur: "invalid date" });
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
    return res.status(400).json({ erreur: "invalid data" });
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
      res.json({ message: "Deletion successful" });
    })
    .catch(next);
});


export default  router;
