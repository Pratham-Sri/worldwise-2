class BookingQueue {
    constructor() {
        this.queue = [];
    }

    enqueue(booking) {
        this.queue.push(booking);
        console.log(`[Queue] Booking ${booking.id} added. Queue size: ${this.queue.length}`);
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }
        const booking = this.queue.shift();
        console.log(`[Queue] Booking ${booking.id} removed. Queue size: ${this.queue.length}`);
        return booking;
    }

    isEmpty() {
        return this.queue.length === 0;
    }

    size() {
        return this.queue.length;
    }
}

module.exports = new BookingQueue();
