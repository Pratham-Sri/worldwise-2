import { useState } from "react";

function BookingForm() {
    const [formData, setFormData] = useState({
        destination: "",
        date: "",
        notes: ""
    });
    const [status, setStatus] = useState("idle");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("submitting");

        try {
            const res = await fetch('http://localhost:5000/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setStatus("success");
                setFormData({ destination: "", date: "", notes: "" });
            } else {
                setStatus("error");
            }
        } catch (err) {
            setStatus("error");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-dark-2 p-8 rounded-lg shadow-md w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-light-2 mb-6">Book a Trip</h2>

            <div className="mb-4">
                <label className="block text-light-1 mb-2 text-sm uppercase font-bold tracking-wide">Destination</label>
                <input
                    type="text"
                    required
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full p-3 rounded bg-light-2 text-dark-1 focus:outline-none focus:ring-2 focus:ring-brand"
                    placeholder="Where to?"
                />
            </div>

            <div className="mb-4">
                <label className="block text-light-1 mb-2 text-sm uppercase font-bold tracking-wide">Date</label>
                <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full p-3 rounded bg-light-2 text-dark-1 focus:outline-none focus:ring-2 focus:ring-brand"
                />
            </div>

            <div className="mb-6">
                <label className="block text-light-1 mb-2 text-sm uppercase font-bold tracking-wide">Notes</label>
                <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full p-3 rounded bg-light-2 text-dark-1 focus:outline-none focus:ring-2 focus:ring-brand h-24"
                    placeholder="Any specific plans?"
                />
            </div>

            <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3 rounded bg-brand text-dark-0 font-bold uppercase tracking-wider hover:bg-brand-dark transition-colors disabled:opacity-50"
            >
                {status === "submitting" ? "Booking..." : "Book Now"}
            </button>

            {status === "success" && <p className="mt-4 text-brand-light text-center">Booking confirmed!</p>}
            {status === "error" && <p className="mt-4 text-red-400 text-center">Something went wrong.</p>}
        </form>
    );
}

export default BookingForm;
