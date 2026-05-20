const Utilisateur = require("../models/utilisateur.model");

exports.getAllUtilisateurs = async (req, res) => {
    try {
        const [rows] = await Utilisateur.getAll();
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getUtilisateurById = async (req, res) => {
    try {
        const [rows] = await Utilisateur.getById(req.params.id);
        if (!rows.length) return res.status(404).json({ message: "Introuvable" });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.createUtilisateur = async (req, res) => {
    try {
        const [result] = await Utilisateur.create(req.body);
        res.status(201).json({ id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateUtilisateur = async (req, res) => {
    try {
        await Utilisateur.update(req.params.id, req.body);
        res.json({ message: "Modifié" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteUtilisateur = async (req, res) => {
    try {
        await Utilisateur.delete(req.params.id);
        res.json({ message: "Supprimé" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};