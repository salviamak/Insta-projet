const bcrypt = require("bcryptjs");
const jwt    = require("jsonwebtoken");
const Utilisateur = require("../models/utilisateur.model");

// POST /api/auth/register
exports.register = async (req, res) => {
    try {
        const { nom, prenom, email, mot_de_passe, role } = req.body;

        // Vérifier si l'email existe déjà
        const [existing] = await Utilisateur.getByEmail(email);
        if (existing.length > 0) {
            return res.status(400).json({ message: "Email déjà utilisé" });
        }

        // Hasher le mot de passe
        const hash = await bcrypt.hash(mot_de_passe, 10);

        // Créer l'utilisateur
        const [result] = await Utilisateur.create({
            nom, prenom, email,
            mot_de_passe: hash,
            role: role || "user"
        });

        res.status(201).json({ message: "Compte créé", id: result.insertId });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// POST /api/auth/login
exports.login = async (req, res) => {
    try {
        const { email, mot_de_passe } = req.body;

        // Chercher l'utilisateur
        const [rows] = await Utilisateur.getByEmail(email);
        if (rows.length === 0) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }

        const user = rows[0];

        // Vérifier le mot de passe
        const valid = await bcrypt.compare(mot_de_passe, user.mot_de_passe);
        if (!valid) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }

        // Générer le token JWT
        const token = jwt.sign(
            { id: user.Id_Utilisateur, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        );

        res.json({
            message: "Connexion réussie",
            token,
            user: {
                id:     user.Id_Utilisateur,
                nom:    user.nom,
                prenom: user.prenom,
                email:  user.email,
                role:   user.role
            }
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// POST /api/auth/logout
exports.logout = (req, res) => {
    // JWT = stateless, le logout se gère côté frontend (supprimer le token)
    res.json({ message: "Déconnecté" });
};