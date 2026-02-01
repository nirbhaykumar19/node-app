const express = require('express');
const router = express.Router();
const { pingDb } = require('../config/database');

router.get('/', async (req, res) => {
    try {
        await pingDb();
        res.status(200).json({ status: 'UP' });
    } catch (error) {
        res.status(500).json({ status: 'DOWN', error: error.message });
    }
});

module.exports = router;