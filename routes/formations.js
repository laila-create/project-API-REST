import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

// List
router.get("/", (req, res, next) => {
  // Filtre : ?titre=...
  prisma.formation.findMany({
    where: { titre: { contains: req.query.titre } },
  })
    .then((liste) => {
      res.json(liste);
    })
    .catch(next);
});


router.get("/:id", (req, res, next) => {
  prisma.formation.findUnique({
    where: { id: Number(req.params.id) },
  })
    .then((formation) => {
      if (!formation) {
        return res.status(404).json({ erreur: "Formation introuvable" });
      }
      res.json(formation);
    })
    .catch(next);
});


router.post("/", (req, res, next) => {
  const { titre, duree } = req.body;
  if (!titre || !duree || duree < 0) {
    return res.status(400).json({ erreur: "Données invalides" });
  }
  prisma.formation.create({
    data: { titre, duree },
  })
    .then((formation) => {
      res.status(201).json(formation);
    })
    .catch(next);
});


router.patch("/:id", (req, res, next) => {
  const { titre, duree } = req.body;
  if (duree < 0) {
    return res.status(400).json({ erreur: "Données invalides" });
  }
  prisma.formation.update({
    where: { id: Number(req.params.id) },
    data: { titre, duree },
  })
    .then((formation) => {
      res.json(formation);
    })
    .catch(next);
});


router.delete("/:id", (req, res, next) => {
  prisma.formation.delete({
    where: { id: Number(req.params.id) },
  })
    .then(() => {
      res.json({ message: "Suppression réussie" });
    })
    .catch(next);
});

export default router;
