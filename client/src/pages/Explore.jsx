import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Map from "../components/Map";

export default function Explore() {
    const [places, setPlaces] = useState([]);

    useEffect(() => {
        // Fetch mock places from backend
        fetch('http://localhost:5000/api/places/suggestions')
            .then(res => res.json())
            .then(data => setPlaces(data))
            .catch(err => console.error("Failed to fetch places:", err));
    }, []);

    return (
        <div className="h-screen flex flex-col bg-dark-1">
            <Navbar />
            <div className="flex-1 relative">
                <Map places={places} />

                <div className="absolute top-4 left-4 z-[1000] bg-white/90 p-4 rounded-md shadow-lg max-w-xs">
                    <h2 className="text-xl font-bold text-dark-1 mb-2">Explore Destinations</h2>
                    <p className="text-sm text-dark-2">Discover top rated places around the world.</p>
                </div>
            </div>
        </div>
    );
}
