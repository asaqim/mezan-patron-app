const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

// Toute route inconnue renvoie l'application (utile si on ajoute plus tard
// un routage côté client ou d'autres pages statiques)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Générateur de patron Mezan en écoute sur le port ${PORT}`);
});
