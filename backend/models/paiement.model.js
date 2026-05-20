const pool = require("../config/db");

const Paiement = {
    getAll: () => pool.query("SELECT * FROM mode_paiement"),
    getById: (id) => pool.query("SELECT * FROM mode_paiement WHERE Id_Paiement = ?", [id]),
    create: (data) => pool.query(
        "INSERT INTO mode_paiement (libelle_paiement) VALUES (?)",
        [data.libelle_paiement]
    ),
    update: (id, data) => pool.query(
        "UPDATE mode_paiement SET libelle_paiement=? WHERE Id_Paiement=?",
        [data.libelle_paiement, id]
    ),
    delete: (id) => pool.query("DELETE FROM mode_paiement WHERE Id_Paiement=?", [id]),
};

module.exports = Paiement;