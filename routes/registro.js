const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/registroController');
const { verifyToken } = require('../middleware/auth');

router.post('/', verifyToken, ctrl.createRegistro);
router.get('/usuario/:userId', verifyToken, ctrl.listRegistroByUser);

module.exports = router;
