const pool = require("../config/db");

const Utilisateur = {
    getAll: () => pool.query("SELECT * FROM utilisateur"),
    getById: (id) => pool.query("SELECT * FROM utilisateur WHERE Id_Utilisateur = ?", [id]),
    create: (data) => pool.query(
        "INSERT INTO utilisateur (nom, prenom, email, mot_de_passe, role) VALUES (?, ?, ?, ?, ?)",
        [data.nom, data.prenom, data.email, data.mot_de_passe, data.role || "user"]
    ),
    update: (id, data) => pool.query(
        "UPDATE utilisateur SET nom=?, prenom=?, email=? WHERE Id_Utilisateur=?",
        [data.nom, data.prenom, data.email, id]
    ),
    delete: (id) => pool.query("DELETE FROM utilisateur WHERE Id_Utilisateur=?", [id]),
    getByEmail: (email) => pool.query("SELECT * FROM utilisateur WHERE email=?", [email]),
};

module.exports = Utilisateur;