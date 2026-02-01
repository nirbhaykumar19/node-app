const express = require('express');
const router = express.Router();
const db = require('../db');

// Health check endpoint
router.get('/health', async (req, res) => {
    try {
        await db.pingDb();
        res.status(200).json({ status: 'healthy' });
    } catch (error) {
        res.status(500).json({ status: 'unhealthy', error: error.message });
    }
});

// Root endpoint to increment and read hits
router.get('/', async (req, res) => {
    try {
        await db.pool.query('INSERT INTO hits DEFAULT VALUES');
        const result = await db.pool.query('SELECT COUNT(*) FROM hits');
        res.status(200).json({ hits: parseInt(result.rows[0].count, 10) });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;