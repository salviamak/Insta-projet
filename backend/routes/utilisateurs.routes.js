const router = require("express").Router();
const ctrl   = require("../controllers/utilisateurController");

router.get("/",    ctrl.getAllUtilisateurs);
router.get("/:id", ctrl.getUtilisateurById);
router.post("/",   ctrl.createUtilisateur);
router.put("/:id", ctrl.updateUtilisateur);
router.delete("/:id", ctrl.deleteUtilisateur);

module.exports = router;