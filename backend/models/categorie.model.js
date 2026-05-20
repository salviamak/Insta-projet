const pool = require("../config/db");

const Categorie = {
    getAll: () => pool.query("SELECT * FROM categorie"),
    getById: (id) => pool.query("SELECT * FROM categorie WHERE Id_Categorie = ?", [id]),
    getArticles: (id) => pool.query(
        "SELECT a.* FROM article a JOIN categorie c ON a.Id_Produit = c.Id_Produit WHERE c.Id_Categorie = ?",
        [id]
    ),
    create: (data) => pool.query(
        "INSERT INTO categorie (libelle, Id_Produit) VALUES (?, ?)",
        [data.libelle, data.Id_Produit]
    ),
    update: (id, data) => pool.query(
        "UPDATE categorie SET libelle=? WHERE Id_Categorie=?",
        [data.libelle, id]
    ),
    delete: (id) => pool.query("DELETE FROM categorie WHERE Id_Categorie=?", [id]),
};

module.exports = Categorie;