import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

// List
router.get("/", (req, res, next) => {
  prisma.formateur.findMany()
    .then((liste) => {
      res.json(liste);
    })
    .catch(next);
});


router.get("/:id", (req, res, next) => {
  prisma.formateur.findUnique({
    where: { id: Number(req.params.id) },
  })
    .then((formateur) => {
      if (!formateur) {
        return res.status(404).json({ erreur: "Formateur introuvable" });
      }
      res.json(formateur);
    })
    .catch(next);
});


router.post("/", (req, res, next) => {
  const { nom, prenom, email, specialite } = req.body;
  if (!nom || !prenom || !email || !specialite) {
    return res.status(400).json({ erreur: "Données invalides" });
  }
  prisma.formateur.create({
    data: { nom, prenom, email, specialite },
  })
    .then((formateur) => {
      res.status(201).json(formateur);
    })
    .catch(next);
});


router.patch("/:id", (req, res, next) => {
  const { nom, prenom, email, specialite } = req.body;
  prisma.formateur.update({
    where: { id: Number(req.params.id) },
    data: { nom, prenom, email, specialite },
  })
    .then((formateur) => {
      res.json(formateur);
    })
    .catch(next);
});


router.delete("/:id", (req, res, next) => {
  prisma.formateur.delete({
    where: { id: Number(req.params.id) },
  })
    .then(() => {
      res.json({ message: "Suppression réussie" });
    })
    .catch(next);
});

export default router;
