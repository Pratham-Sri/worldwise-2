const express = require('express');
const router = express.Router();
const https = require('https');

// Search for a place (Forward Geocoding)
router.get('/search', async (req, res) => {
    const { q } = req.query;
    if (!q) return res.status(400).json({ message: 'Query required' });

    // Using Nominatim (OpenStreetMap) Public API
    // Note: In production, respect usage limits and User-Agent policies
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}`;

    https.get(url, { headers: { 'User-Agent': 'WorldWise-Mock/1.0' } }, (apiRes) => {
        let data = '';
        apiRes.on('data', chunk => data += chunk);
        apiRes.on('end', () => {
            try {
                res.json(JSON.parse(data));
            } catch (e) {
                res.status(500).json({ message: 'Error parsing geo data' });
            }
        });
    }).on('error', (e) => {
        res.status(500).json({ message: 'Geo API Error' });
    });
});

// Reverse Geocoding
router.get('/reverse', (req, res) => {
    const { lat, lon } = req.query;
    if (!lat || !lon) return res.status(400).json({ message: 'Lat/Lon required' });

    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;

    https.get(url, { headers: { 'User-Agent': 'WorldWise-Mock/1.0' } }, (apiRes) => {
        let data = '';
        apiRes.on('data', chunk => data += chunk);
        apiRes.on('end', () => {
            try {
                res.json(JSON.parse(data));
            } catch (e) {
                res.status(500).json({ message: 'Error parsing geo data' });
            }
        });
    }).on('error', (e) => {
        res.status(500).json({ message: 'Geo API Error' });
    });
});

module.exports = router;
