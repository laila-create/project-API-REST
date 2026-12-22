// Middleware d'erreur : 4 paramètres
function errorHandler(err, req, res, next) {
  // P2025 : Prisma n'a pas trouvé l'id
  if (err.code === "P2025") {
    return res.status(404).json({ erreur: "Ressource introuvable" });
  }
  // Mauvais type, doublon, id lié inexistant ou JSON mal écrit
  if (
    err.name === "PrismaClientValidationError" ||
    err.code === "P2002" ||
    err.code === "P2003" ||
    err.type === "entity.parse.failed"
  ) {
    return res.status(400).json({ erreur: "Données invalides" });
  }
  console.error(err);
  res.status(500).json({ erreur: "Erreur du serveur" });
}

export default errorHandler;
