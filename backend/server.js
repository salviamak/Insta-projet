const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db"); 

// Import des routes
const authRoutes        = require("./routes/auth.routes");
const utilisateurRoutes = require("./routes/utilisateurs.routes");
const articleRoutes     = require("./routes/articles.routes");
const categorieRoutes   = require("./routes/categories.routes");
const commandeRoutes    = require("./routes/commandes.routes");
const adresseRoutes     = require("./routes/adresses.routes");
const paiementRoutes    = require("./routes/paiements.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/test-db",async(req,res) =>{
    try{
        const[rows]=await pool.query("SHOW TABLES");
        res.json(rows);
    }catch(err){
        console.error("Erreur lors de la connexion à la base de données :", err);
        res.status(500).json({error: "Erreur lors de la connexion à la base de données"});
    }
})

app.use("/api/auth", authRoutes);
app.use("/api/utilisateurs", utilisateurRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/categories", categorieRoutes);
app.use("/api/commandes", commandeRoutes);
app.use("/api/adresses", adresseRoutes);
app.use("/api/paiements", paiementRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});