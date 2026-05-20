        const router = require("express").Router();
        const ctrl   = require("../controllers/adresseController");

        router.get("/:id/adresses",              ctrl.getAdressesByUser);
        router.post("/:id/adresses",             ctrl.createAdresse);
        router.put("/:id/adresses/:adresseId",   ctrl.updateAdresse);
        router.delete("/:id/adresses/:adresseId", ctrl.unlinkAdresse);

        module.exports = router;