const pool = require("../config/db");

exports.getAllCommandes = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM commander");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCommandesByUser = async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM commander WHERE Id_Utilisateur = ?",
            [req.params.id]
        );
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createCommande = async (req, res) => {
    try {
        const { Id_Utilisateur, Id_Produit, Id_Paiement, adress_livraison, quantite } = req.body;
        await pool.query(
            "INSERT INTO commander (Id_Utilisateur, Id_Produit, Id_Paiement, date_commande, adress_livraison, quantite) VALUES (?, ?, ?, NOW(), ?, ?)",
            [Id_Utilisateur, Id_Produit, Id_Paiement, adress_livraison, quantite]
        );
        res.status(201).json({ message: "Commande creee" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateCommande = async (req, res) => {
    try {
        const { userId, produitId, paiementId } = req.params;
        const { date_liv, date_paiement } = req.body;
        await pool.query(
            "UPDATE commander SET date_liv=?, date_paiement=? WHERE Id_Utilisateur=? AND Id_Produit=? AND Id_Paiement=?",
            [date_liv, date_paiement, userId, produitId, paiementId]
        );
        res.json({ message: "Commande modifiee" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteCommande = async (req, res) => {
    try {
        const { userId, produitId, paiementId } = req.params;
        await pool.query(
            "DELETE FROM commander WHERE Id_Utilisateur=? AND Id_Produit=? AND Id_Paiement=?",
            [userId, produitId, paiementId]
        );
        res.json({ message: "Commande annulee" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
