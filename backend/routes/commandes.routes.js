const router = require("express").Router();
const ctrl   = require("../controllers/commandeController");

router.get("/",                              ctrl.getAllCommandes);
router.get("/utilisateur/:id",               ctrl.getCommandesByUser);
router.post("/",                             ctrl.createCommande);
router.put("/:userId/:produitId/:paiementId",    ctrl.updateCommande);
router.delete("/:userId/:produitId/:paiementId", ctrl.deleteCommande);

module.exports = router;