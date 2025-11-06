const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/tareaController');
const { verifyToken } = require('../middleware/auth');
const { permit } = require('../middleware/authorize');

// Create tarea - Admin or Arquitecto
router.post('/', verifyToken, permit('Administrador','Arquitecto'), ctrl.createTarea);
router.get('/', verifyToken, ctrl.listTareas);
router.get('/:id', verifyToken, ctrl.getTarea);
router.put('/:id', verifyToken, permit('Administrador','Arquitecto','Supervisor'), ctrl.updateTarea);
router.delete('/:id', verifyToken, permit('Administrador'), ctrl.deleteTarea);

module.exports = router;
