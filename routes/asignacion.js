const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/asignacionController');
const { verifyToken } = require('../middleware/auth');
const { permit } = require('../middleware/authorize');

// Assign a task - Admin or Arquitecto
router.post('/', verifyToken, permit('Administrador','Arquitecto'), ctrl.assignTarea);
// List assignments for a user
router.get('/usuario/:userId', verifyToken, ctrl.listAsignacionesByUser);
// List assignments for a task
router.get('/tarea/:tareaId', verifyToken, ctrl.listAsignacionesByTarea);
// Remove assignment
router.delete('/:id', verifyToken, permit('Administrador','Arquitecto'), ctrl.removeAsignacion);

module.exports = router;
