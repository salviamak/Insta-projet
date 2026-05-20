const pool = require("../config/db");

const Commande = {
    getAll: () => pool.query("SELECT * FROM commander"),
    getByUser: (userId) => pool.query(
        "SELECT * FROM commander WHERE Id_Utilisateur = ?", [userId]
    ),
    create: (data) => pool.query(
        "INSERT INTO commander (Id_Utilisateur, Id_Produit, Id_Paiement, date_commande, adress_livraison, quantité) VALUES (?, ?, ?, NOW(), ?, ?)",
        [data.Id_Utilisateur, data.Id_Produit, data.Id_Paiement, data.adress_livraison, data.quantite]
    ),
    update: (ids, data) => pool.query(
        "UPDATE commander SET date_liv=?, date_paiement=? WHERE Id_Utilisateur=? AND Id_Produit=? AND Id_Paiement=?",
        [data.date_liv, data.date_paiement, ids.userId, ids.produitId, ids.paiementId]
    ),
    delete: (ids) => pool.query(
        "DELETE FROM commander WHERE Id_Utilisateur=? AND Id_Produit=? AND Id_Paiement=?",
        [ids.userId, ids.produitId, ids.paiementId]
    ),
};

module.exports = Commande;