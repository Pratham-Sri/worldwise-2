const express = require('express');
const router = express.Router();

// Mock Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    // Accept any credentials for mock mode
    if (email && password) {
        return res.status(200).json({
            token: 'mock-jwt-token-123456',
            user: {
                id: 'user-1',
                email: email,
                name: 'Mock User'
            }
        });
    }
    res.status(400).json({ message: 'Email and password required' });
});

// Mock Signup
router.post('/signup', (req, res) => {
    const { email, password, name } = req.body;
    res.status(201).json({
        token: 'mock-jwt-token-123456',
        user: {
            id: 'user-1',
            email: email,
            name: name || 'Mock User'
        }
    });
});

module.exports = router;
