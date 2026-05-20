const router = require('express').Router();


// le fichier réel s'appelle authControllers.js
const authController = require('../controllers/authControllers');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);  

module.exports = router;