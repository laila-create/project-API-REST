const express = require("express");
const prisma = require("../prisma");

const router = express.Router();

// Liste
router.get("/", (req, res, next) => {

  prisma.etudiant.findMany({
    where: { nom: { contains: req.query.nom } },
  })
    .then((liste) => {
      res.json(liste);
    })
    .catch(next);
});


router.get("/:id", (req, res, next) => {
  prisma.etudiant.findUnique({
    where: { id: Number(req.params.id) },
  })
    .then((etudiant) => {
      if (!etudiant) {
        return res.status(404).json({ erreur: "student not found" });
      }
      res.json(etudiant);
    })
    .catch(next);
});

// Création
router.post("/", (req, res, next) => {
  const { nom, prenom, email } = req.body;
  if (!nom || !prenom || !email || !email.includes("@")) {
    return res.status(400).json({ erreur: "Invalid data" });
  }
  prisma.etudiant.create({
    data: { nom, prenom, email },
  })
    .then((etudiant) => {
      res.status(201).json(etudiant);
    })
    .catch(next);
});

// Modification
router.patch("/:id", (req, res, next) => {
  const { nom, prenom, email } = req.body;
  if (email && !email.includes("@")) {
    return res.status(400).json({ erreur: "Invalid data" });
  }
  prisma.etudiant.update({
    where: { id: Number(req.params.id) },
    data: { nom, prenom, email },
  })
    .then((etudiant) => {
      res.json(etudiant);
    })
    .catch(next);
});

// Suppression
router.delete("/:id", (req, res, next) => {
  prisma.etudiant.delete({
    where: { id: Number(req.params.id) },
  })
    .then(() => {
      res.json({ message: "Deletion successful" });
    })
    .catch(next);
});


export default  router;

