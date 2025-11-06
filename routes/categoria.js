const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/categoriaController');
const { verifyToken } = require('../middleware/auth');
const { permit } = require('../middleware/authorize');

router.get('/', verifyToken, ctrl.listCategorias);
router.post('/', verifyToken, permit('Administrador','Arquitecto','Supervisor'), ctrl.createCategoria);

module.exports = router;
