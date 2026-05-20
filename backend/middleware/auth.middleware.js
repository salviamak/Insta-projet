const jwt = require("jsonwebtoken");

// Vérifie que l'utilisateur est connecté (token JWT valide)
exports.auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Token manquant" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { id, role } disponible dans tous les controllers
        next();
    } catch (err) {
        return res.status(401).json({ message: "Token invalide ou expiré" });
    }
};

// Vérifie que l'utilisateur est admin
exports.isAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: "Non authentifié" });
    }

    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Accès refusé : admin requis" });
    }

    next();
};