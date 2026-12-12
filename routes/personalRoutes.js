const express = require('express');
const router = express.Router();
const personalController = require('../controllers/personalController');

router.get('/', personalController.listar);
router.post('/guardar', personalController.guardar);
router.get('/eliminar/:id', personalController.eliminar);

module.exports = router;