const express = require('express');
const { Pool } = require('pg');
require('dotenv').config();

const healthRouter = require('./routes/health');
const indexRouter = require('./routes/index');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/health', healthRouter);
app.use('/', indexRouter);

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});