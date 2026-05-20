const Article = require("../models/article.model");

exports.getAllArticles = async (req, res) => {
    try {
        const [rows] = await Article.getAll();
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getArticleById = async (req, res) => {
    try {
        const [rows] = await Article.getById(req.params.id);
        if (!rows.length) return res.status(404).json({ message: "Introuvable" });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.createArticle = async (req, res) => {
    try {
        const [result] = await Article.create(req.body);
        res.status(201).json({ id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateArticle = async (req, res) => {
    try {
        await Article.update(req.params.id, req.body);
        res.json({ message: "Modifié" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteArticle = async (req, res) => {
    try {
        await Article.delete(req.params.id);
        res.json({ message: "Supprimé" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};