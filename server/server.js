const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Load Balancer
const LoadBalancer = require('./services/LoadBalancer');
LoadBalancer.start();

// Mock Data Store (In-Memory)
global.mockDb = {
    users: [],
    bookings: [],
    places: [],
    feedback: []
};

// Routes
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const geoRoutes = require('./routes/geoRoutes');
const placeRoutes = require('./routes/placeRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/geo', geoRoutes);
app.use('/api/places', placeRoutes);

app.get('/', (req, res) => {
    res.send('WorldWise API is running (Mock Mode)');
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
