
const dns = require("dns");
// Force l'utilisation du DNS de Google pour contourner les soucis de résolution
// des enregistrements SRV de MongoDB Atlas sous Windows.
dns.setServers(["8.8.8.8", "8.8.4.4"]);
 
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();
 
const parfumsRouter = require("./routes/parfums");
 
const app = express();
const PORT = process.env.PORT || 5000;
 
// Middlewares
app.use(cors());
app.use(express.json());
 
// Routes API
app.use("/api/parfums", parfumsRouter);
 
// Servir le frontend React buildé (production)
app.use(express.static(path.join(__dirname, "public")));
 
// Toute route qui n'est pas /api/* renvoie l'app React (routing côté client)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
 
// Connexion à MongoDB puis démarrage du serveur
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connecté à MongoDB Atlas");
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur le port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Erreur de connexion à MongoDB :", err.message);
  });