const express = require('express');
const router = express.Router();
const { getDummyData } = require('../controllers/dataController');

// GET all data
router.get('/data', getDummyData);

module.exports = router;
