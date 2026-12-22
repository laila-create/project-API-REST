import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

// Liste
router.get("/", (req, res, next) => {
  prisma.session.findMany()
    .then((liste) => {
      res.json(liste);
    })
    .catch(next);
});

router.get("/:id", (req, res, next) => {
  prisma.session.findUnique({
    where: { id: Number(req.params.id) },
  })
    .then((session) => {
      if (!session) {
        return res.status(404).json({ erreur: "Session introuvable" });
      }
      res.json(session);
    })
    .catch(next);
});


router.post("/", (req, res, next) => {
  const { dateDebut, dateFin, formationId, formateurId } = req.body;
  if (!dateDebut || !dateFin || !formationId || !formateurId) {
    return res.status(400).json({ erreur: "Données invalides" });
  }
  prisma.session.create({
    data: {
      dateDebut: dateDebut && new Date(dateDebut),
      dateFin: dateFin && new Date(dateFin),
      formationId,
      formateurId,
    },
  })
    .then((session) => {
      res.status(201).json(session);
    })
    .catch(next);
});


router.patch("/:id", (req, res, next) => {
  const { dateDebut, dateFin, formationId, formateurId } = req.body;
  prisma.session.update({
    where: { id: Number(req.params.id) },
    data: {
      dateDebut: dateDebut && new Date(dateDebut),
      dateFin: dateFin && new Date(dateFin),
      formationId,
      formateurId,
    },
  })
    .then((session) => {
      res.json(session);
    })
    .catch(next);
});


router.delete("/:id", (req, res, next) => {
  prisma.session.delete({
    where: { id: Number(req.params.id) },
  })
    .then(() => {
      res.json({ message: "Suppression réussie" });
    })
    .catch(next);
});

export default router;
