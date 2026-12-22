// Middleware d'erreur : 4 paramètres
function errorHandler(err, req, res, next) {
  console.log(err.message);

  // P2025 : l'id n'existe pas
  if (err.code === "P2025") {
    return res.status(404).json({ erreur: "Introuvable" });
  }

  // toutes les autres erreurs
  res.status(400).json({ erreur: "Données invalides" });
}

export default errorHandler;