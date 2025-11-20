import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
    return (
        <main className="h-screen bg-dark-1 text-light-2 overflow-hidden">
            <Navbar />

            <section className="flex flex-col items-center justify-center h-[85vh] text-center px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                    You travel the world.
                    <br />
                    <span className="text-brand">WorldWise keeps track of your adventures.</span>
                </h1>
                <h2 className="text-xl md:text-2xl text-light-1 mb-12 max-w-3xl">
                    A world map that tracks your footsteps into every city you can think of. Never forget your wonderful experiences, and show your friends how you have wandered the world.
                </h2>
                <Link
                    to="/explore"
                    className="px-8 py-4 text-xl font-bold uppercase rounded-full bg-brand text-dark-0 hover:bg-brand-dark transition-colors"
                >
                    Start Tracking Now
                </Link>
            </section>
        </main>
    );
}
