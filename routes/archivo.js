const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/archivoController');
const { verifyToken } = require('../middleware/auth');

router.post('/', verifyToken, ctrl.createArchivo);
router.get('/', verifyToken, ctrl.listArchivos);

module.exports = router;
