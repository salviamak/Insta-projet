const pool = require("../config/db");

const Adresse = {
    getByUser: (userId) => pool.query(
        "SELECT a.* FROM adresse a JOIN possede p ON a.Id_Adresse = p.Id_Adresse WHERE p.Id_Utilisateur = ?",
        [userId]
    ),
    create: (data) => pool.query(
        "INSERT INTO adresse (rue, ville, Pays) VALUES (?, ?, ?)",
        [data.rue, data.ville, data.Pays]
    ),
    link: (userId, adresseId) => pool.query(
        "INSERT INTO possede (Id_Utilisateur, Id_Adresse) VALUES (?, ?)",
        [userId, adresseId]
    ),
    update: (id, data) => pool.query(
        "UPDATE adresse SET rue=?, ville=?, Pays=? WHERE Id_Adresse=?",
        [data.rue, data.ville, data.Pays, id]
    ),
    unlink: (userId, adresseId) => pool.query(
        "DELETE FROM possede WHERE Id_Utilisateur=? AND Id_Adresse=?",
        [userId, adresseId]
    ),
};

module.exports = Adresse;