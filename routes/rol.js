const express = require('express');
const router = express.Router();
const controller = require('../controllers/rolController');
const { verifyToken } = require('../middleware/auth');
const { permit } = require('../middleware/authorize');

// Only authenticated users can list roles
router.get('/', verifyToken, controller.listRoles);

// Admins can create roles
router.post('/', verifyToken, permit(1), controller.createRole);

module.exports = router;
