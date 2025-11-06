const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/proyectoController');
const { verifyToken } = require('../middleware/auth');
const { permit } = require('../middleware/authorize');

// Create proyecto - only Administrador or Arquitecto
router.post('/', verifyToken, permit('Administrador','Arquitecto'), ctrl.createProyecto);
// List proyectos - authenticated
router.get('/', verifyToken, ctrl.listProyectos);
router.get('/:id', verifyToken, ctrl.getProyecto);
router.put('/:id', verifyToken, permit('Administrador','Arquitecto'), ctrl.updateProyecto);
router.delete('/:id', verifyToken, permit('Administrador'), ctrl.deleteProyecto);

module.exports = router;
