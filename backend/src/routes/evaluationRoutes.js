const express = require('express');
const router = express.Router();
const evaluationController = require('../controllers/evaluationController');

// Rota para avaliar o código HTML e CSS
router.post('/evaluate', evaluationController.evaluate);

module.exports = router;