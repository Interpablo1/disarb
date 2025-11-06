const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuarioController');
const { verifyToken } = require('../middleware/auth');

// Public
router.post('/register', controller.register);
router.post('/login', controller.login);

// Protected
router.get('/', verifyToken, controller.getAll);
router.get('/:id', verifyToken, controller.getById);
router.put('/:id', verifyToken, controller.update);
router.delete('/:id', verifyToken, controller.remove);

module.exports = router;
