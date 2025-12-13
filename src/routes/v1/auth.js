const express = require('express');
const router = express.Router();
const authController = require('../../controllers/authController');

router.post('/', authController.doAuth);
router.get('/:address', authController.getNonce);

module.exports = router;
