const express = require('express');
const router = express.Router();
const { getDummyData, addDummyData } = require('../controllers/dataController');

// GET data
router.get('/data', getDummyData);

// POST data
router.post('/data', addDummyData);

module.exports = router;
