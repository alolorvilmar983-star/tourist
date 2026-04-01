const express = require('express');
const cors = require('cors');
const db = require('./database');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// --- MULTER CONFIGURATION ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// --- ROUTES ---

// GET: All Tourist Spots (with Location and Category)
app.get('/api/spots', async (req, res) => {
    try {
        const query = `
            SELECT ts.*, l.country, l.city, l.address, c.name as category_name
            FROM TOURIST_SPOT ts
            JOIN LOCATION l ON ts.location_id = l.location_id
            JOIN CATEGORY c ON ts.category_id = c.category_id
        `;
        const [rows] = await db.query(query);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET: Single Tourist Spot
app.get('/api/spots/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = `
            SELECT ts.*, l.country, l.city, l.address, c.name as category_name
            FROM TOURIST_SPOT ts
            JOIN LOCATION l ON ts.location_id = l.location_id
            JOIN CATEGORY c ON ts.category_id = c.category_id
            WHERE ts.spot_id = ?
        `;
        const [rows] = await db.query(query, [id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Spot not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Create a New Tourist Spot
app.post('/api/spots', upload.single('image'), async (req, res) => {
    try {
        const { name, description, country, city, address, category_id } = req.body;
        const image_url = req.file ? req.file.filename : null;
        
        // Insert into LOCATION
        const [locResult] = await db.query(
            `INSERT INTO LOCATION (country, city, address) VALUES (?, ?, ?)`,
            [country, city, address]
        );
        const location_id = locResult.insertId;

        // Insert into TOURIST_SPOT
        const [spotResult] = await db.query(
            `INSERT INTO TOURIST_SPOT (name, description, location_id, category_id, image_url, created_by) VALUES (?, ?, ?, ?, ?, ?)`,
            [name, description, location_id, category_id, image_url, 1] // Defaulting created_by to 1 (Admin)
        );
        
        res.status(201).json({ spot_id: spotResult.insertId, message: 'Spot created successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT: Update an Existing Tourist Spot
app.put('/api/spots/:id', upload.single('image'), async (req, res) => {
    try {
        console.log(`Updating spot ${req.params.id}...`);
        const { id } = req.params;
        const { name, description, country, city, address, category_id } = req.body;
        
        // Get the location_id and current image_url associated with this spot
        const [spots] = await db.query(`SELECT location_id, image_url FROM TOURIST_SPOT WHERE spot_id = ?`, [id]);
        if (spots.length === 0) return res.status(404).json({ error: 'Spot not found' });

        const location_id = spots[0].location_id;
        const current_image_url = spots[0].image_url;
        const image_url = req.file ? req.file.filename : current_image_url;

        // Update LOCATION
        await db.query(
            `UPDATE LOCATION SET country = ?, city = ?, address = ? WHERE location_id = ?`,
            [country, city, address, location_id]
        );

        // Update TOURIST_SPOT
        await db.query(
            `UPDATE TOURIST_SPOT SET name = ?, description = ?, category_id = ?, image_url = ? WHERE spot_id = ?`,
            [name, description, category_id, image_url, id]
        );

        res.json({ message: 'Spot updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE: Remove a Tourist Spot
app.delete('/api/spots/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.query(`DELETE FROM TOURIST_SPOT WHERE spot_id = ?`, [id]);
        res.json({ message: 'Spot deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET: Categories (for dropdowns)
app.get('/api/categories', async (req, res) => {
    try {
        const [rows] = await db.query(`SELECT * FROM CATEGORY`);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
