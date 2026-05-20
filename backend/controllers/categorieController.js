const pool = require("../config/db");

exports.getAllCategories = async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM categorie");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getArticlesByCategorie = async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT a.* FROM article a JOIN categorie c ON a.Id_Produit = c.Id_Produit WHERE c.Id_Categorie = ?",
            [req.params.id]
        );
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createCategorie = async (req, res) => {
    try {
        const { libelle, Id_Produit } = req.body;
        const [result] = await pool.query(
            "INSERT INTO categorie (libelle, Id_Produit) VALUES (?, ?)",
            [libelle, Id_Produit]
        );
        res.status(201).json({ id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateCategorie = async (req, res) => {
    try {
        const { libelle } = req.body;
        await pool.query(
            "UPDATE categorie SET libelle=? WHERE Id_Categorie=?",
            [libelle, req.params.id]
        );
        res.json({ message: "Catégorie modifiée" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteCategorie = async (req, res) => {
    try {
        await pool.query(
            "DELETE FROM categorie WHERE Id_Categorie=?",
            [req.params.id]
        );
        res.json({ message: "Catégorie supprimée" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};