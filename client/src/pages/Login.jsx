import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Login() {
    const [email, setEmail] = useState("test@example.com");
    const [password, setPassword] = useState("password");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (res.ok) {
                // In a real app, store token in context/localStorage
                console.log("Logged in:", data);
                navigate('/dashboard');
            } else {
                setError(data.message || "Login failed");
            }
        } catch (err) {
            setError("Failed to connect to server");
        }
    };

    return (
        <div className="h-screen bg-dark-1 flex flex-col">
            <Navbar />
            <div className="flex-1 flex items-center justify-center px-4">
                <form onSubmit={handleLogin} className="bg-dark-2 p-8 rounded-lg shadow-lg w-full max-w-md">
                    <h2 className="text-3xl font-bold text-light-2 mb-6 text-center">Welcome Back</h2>

                    {error && <div className="bg-red-500/20 text-red-200 p-3 rounded mb-4 text-sm">{error}</div>}

                    <div className="mb-4">
                        <label className="block text-light-1 mb-2 text-sm uppercase font-bold">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 rounded bg-light-2 text-dark-1 focus:outline-none focus:ring-2 focus:ring-brand"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-light-1 mb-2 text-sm uppercase font-bold">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 rounded bg-light-2 text-dark-1 focus:outline-none focus:ring-2 focus:ring-brand"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded bg-brand text-dark-0 font-bold uppercase tracking-wider hover:bg-brand-dark transition-colors"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
