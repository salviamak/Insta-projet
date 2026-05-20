const router = require("express").Router();
const ctrl   = require("../controllers/categorieController");

router.get("/",             ctrl.getAllCategories);
router.get("/:id/articles", ctrl.getArticlesByCategorie);
router.post("/",            ctrl.createCategorie);
router.put("/:id",          ctrl.updateCategorie);
router.delete("/:id",       ctrl.deleteCategorie);

module.exports = router;