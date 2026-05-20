const Paiement = require("../models/paiement.model");

exports.getAllPaiements = async (req, res) => {
    try {
        const [rows] = await Paiement.getAll();
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.createPaiement = async (req, res) => {
    try {
        const [result] = await Paiement.create(req.body);
        res.status(201).json({ id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updatePaiement = async (req, res) => {
    try {
        await Paiement.update(req.params.id, req.body);
        res.json({ message: "Modifié" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deletePaiement = async (req, res) => {
    try {
        await Paiement.delete(req.params.id);
        res.json({ message: "Supprimé" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};