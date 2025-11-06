const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/gastoController');
const { verifyToken } = require('../middleware/auth');
const { permit } = require('../middleware/authorize');

// Create gasto - Admin/Arquitecto/Supervisor
router.post('/', verifyToken, permit('Administrador','Arquitecto','Supervisor'), ctrl.createGasto);
router.get('/proyecto/:proyectoId', verifyToken, ctrl.listGastosByProyecto);

module.exports = router;
