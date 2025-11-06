const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reporteController');
const { verifyToken } = require('../middleware/auth');

// Create report - any authenticated user
router.post('/', verifyToken, ctrl.createReporte);
router.get('/tarea/:tareaId', verifyToken, ctrl.listReportesByTarea);

module.exports = router;
