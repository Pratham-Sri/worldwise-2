import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="flex items-center justify-between px-8 py-6 bg-dark-1">
            <NavLink to="/" className="text-3xl font-bold tracking-widest uppercase text-brand">
                WorldWise
            </NavLink>

            <ul className="flex items-center gap-8">
                <li>
                    <NavLink to="/explore" className="text-lg font-semibold text-light-2 hover:text-brand">
                        Explore
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/login" className="px-6 py-2 text-lg font-semibold rounded-md bg-brand text-dark-0 hover:bg-brand-dark">
                        Login
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;
