const router = require("express").Router();
const ctrl   = require("../controllers/paiementController");

router.get("/",    ctrl.getAllPaiements);
router.post("/",   ctrl.createPaiement);
router.put("/:id", ctrl.updatePaiement);
router.delete("/:id", ctrl.deletePaiement);

module.exports = router;