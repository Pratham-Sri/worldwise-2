const express = require('express');
const router = express.Router();
const BookingQueue = require('../services/BookingQueue');

// Get all bookings for a user
router.get('/', (req, res) => {
    // In a real app, filter by user ID from token
    res.status(200).json(global.mockDb.bookings);
});

// Create a new booking (Async via Queue)
router.post('/', (req, res) => {
    const booking = {
        id: Date.now().toString(),
        ...req.body,
        status: 'Queued',
        createdAt: new Date()
    };

    // Add to Queue
    BookingQueue.enqueue(booking);

    // Respond immediately with Queued status
    res.status(202).json({
        message: 'Booking request received and queued.',
        bookingId: booking.id,
        status: 'Queued'
    });
});

// Delete a booking
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    global.mockDb.bookings = global.mockDb.bookings.filter(b => b.id !== id);
    res.status(200).json({ message: 'Booking deleted' });
});

module.exports = router;
