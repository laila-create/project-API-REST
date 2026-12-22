import express from "express";
import "dotenv/config";
import etudiantsRoutes from "./routes/etudiants.js";
import formateursRoutes from "./routes/formateurs.js";
import formationsRoutes from "./routes/formations.js";
import sessionsRoutes from "./routes/sessions.js";
import inscriptionsRoutes from "./routes/inscriptions.js";
import evaluationsRoutes from "./routes/evaluations.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
app.use(express.json());

app.use("/etudiants", etudiantsRoutes);
app.use("/inscriptions", inscriptionsRoutes);
app.use("/evaluations", evaluationsRoutes);
app.use("/formateurs", formateursRoutes);
app.use("/formations", formationsRoutes);
app.use("/sessions", sessionsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorHandler);

app.listen(3000, () => console.log("Serveur sur http://localhost:3000"));