const express = require('express');
const router = express.Router();

// Get suggested places (Mock data)
router.get('/suggestions', (req, res) => {
    const suggestions = [
        { id: '1', name: 'Paris, France', lat: 48.8566, lon: 2.3522, rating: 4.8 },
        { id: '2', name: 'Tokyo, Japan', lat: 35.6762, lon: 139.6503, rating: 4.9 },
        { id: '3', name: 'New York, USA', lat: 40.7128, lon: -74.0060, rating: 4.7 }
    ];
    res.json(suggestions);
});

// Submit feedback
router.post('/feedback', (req, res) => {
    const feedback = {
        id: Date.now().toString(),
        ...req.body,
        createdAt: new Date()
    };
    global.mockDb.feedback.push(feedback);
    res.status(201).json({ message: 'Feedback received', feedback });
});

module.exports = router;
