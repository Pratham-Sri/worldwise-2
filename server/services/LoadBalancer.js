const BookingQueue = require('./BookingQueue');
const BookingWorker = require('./BookingWorker');

class LoadBalancer {
    constructor(workerCount = 3) {
        this.workers = [];
        for (let i = 0; i < workerCount; i++) {
            this.workers.push(new BookingWorker(i + 1));
        }
        this.isRunning = false;
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        console.log('[LoadBalancer] Started.');
        this.loop();
    }

    async loop() {
        while (this.isRunning) {
            if (!BookingQueue.isEmpty()) {
                const availableWorker = this.workers.find(w => !w.busy);

                if (availableWorker) {
                    const booking = BookingQueue.dequeue();
                    if (booking) {
                        // Process in background (don't await here to keep loop running)
                        availableWorker.process(booking).catch(err => {
                            console.error(`[LoadBalancer] Error processing booking ${booking.id}:`, err);
                        });
                    }
                }
            }

            // Small delay to prevent CPU spinning
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    stop() {
        this.isRunning = false;
        console.log('[LoadBalancer] Stopped.');
    }
}

module.exports = new LoadBalancer();
