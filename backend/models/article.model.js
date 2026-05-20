const pool = require("../config/db");

const Article = {
    getAll: () => pool.query("SELECT * FROM article"),
    getById: (id) => pool.query("SELECT * FROM article WHERE Id_Produit = ?", [id]),
    create: (data) => pool.query(
        "INSERT INTO article (nom, description, prix, stock, ImageURL) VALUES (?, ?, ?, ?, ?)",
        [data.nom, data.description, data.prix, data.stock, data.ImageURL]
    ),
    update: (id, data) => pool.query(
        "UPDATE article SET nom=?, description=?, prix=?, stock=?, ImageURL=? WHERE Id_Produit=?",
        [data.nom, data.description, data.prix, data.stock, data.ImageURL, id]
    ),
    delete: (id) => pool.query("DELETE FROM article WHERE Id_Produit=?", [id]),
};

module.exports = Article;