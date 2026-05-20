const Adresse = require("../models/adresse.model");

exports.getAdressesByUser = async (req, res) => {
    try {
        const [rows] = await Adresse.getByUser(req.params.id);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.createAdresse = async (req, res) => {
    try {
        const [result] = await Adresse.create(req.body);
        await Adresse.link(req.params.id, result.insertId);
        res.status(201).json({ id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateAdresse = async (req, res) => {
    try {
        await Adresse.update(req.params.adresseId, req.body);
        res.json({ message: "Adresse modifiée" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.unlinkAdresse = async (req, res) => {
    try {
        await Adresse.unlink(req.params.id, req.params.adresseId);
        res.json({ message: "Adresse dissociée" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};