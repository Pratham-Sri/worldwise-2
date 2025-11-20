class BookingWorker {
    constructor(id) {
        this.id = id;
        this.busy = false;
    }

    async process(booking) {
        this.busy = true;
        console.log(`[Worker ${this.id}] Processing booking ${booking.id}...`);

        // Simulate processing time (e.g., payment validation, inventory check)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Add to global mock DB (simulating persistence)
        global.mockDb.bookings.push({
            ...booking,
            status: 'Confirmed',
            processedBy: `Worker-${this.id}`,
            processedAt: new Date()
        });

        console.log(`[Worker ${this.id}] Booking ${booking.id} confirmed.`);
        this.busy = false;
        return true;
    }
}

module.exports = BookingWorker;
