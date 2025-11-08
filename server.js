const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

const port = 3000;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

pool.connect((err, client, release) => {
    if (err) {
        console.error(err.stack);
    } else {
        console.log('Connected to PostgreSQL database');
        release();
    }
});

app.get('/', async (req, res) => {
    try {
        // extract url parameters
        const { month } = req.query;
    

        let query = 'SELECT * FROM crimes WHERE latitude IS NOT NULL';
        const params = [];
    
        if (month) {
            params.push(month + '-01');
            query += ` AND DATE_TRUNC('month', date_occurred) = $${params.length}`;
        }
    
        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (err) {
        console.error('Error:', err);
        res.status(500).json({ error: 'Database error' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});