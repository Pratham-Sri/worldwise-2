import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import BookingForm from "../components/BookingForm";

export default function Dashboard() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/bookings')
            .then(res => res.json())
            .then(data => setBookings(data))
            .catch(err => console.error("Failed to fetch bookings:", err));
    }, []);

    return (
        <div className="min-h-screen bg-dark-1 text-light-2">
            <Navbar />

            <div className="container mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
                <div>
                    <h1 className="text-3xl font-bold mb-6">Your Trips</h1>
                    <div className="space-y-4">
                        {bookings.length === 0 ? (
                            <p className="text-light-1 italic">No bookings yet. Start your adventure!</p>
                        ) : (
                            bookings.map(booking => (
                                <div key={booking.id} className="bg-dark-2 p-4 rounded-l border-l-4 border-brand">
                                    <h3 className="text-xl font-bold">{booking.destination}</h3>
                                    <p className="text-light-1 text-sm">{new Date(booking.date).toLocaleDateString()}</p>
                                    {booking.notes && <p className="mt-2 text-light-2">{booking.notes}</p>}
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div>
                    <BookingForm />
                </div>
            </div>
        </div>
    );
}
