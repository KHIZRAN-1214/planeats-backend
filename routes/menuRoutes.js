// routes/menuRoutes.js
const express = require('express');
const router = express.Router();
const { generateMenu } = require('../controllers/menuController');

router.post('/generate', generateMenu);

module.exports = router;
