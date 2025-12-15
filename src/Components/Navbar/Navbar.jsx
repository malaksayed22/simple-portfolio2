import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`bg-[#2c3e50] shadow-2xl fixed top-0 w-full z-50 transition-all duration-300 ${
                scrolled ? "py-2" : "py-4"
            }`}
        >
            <div className={`container flex px-10 transition-all duration-300 ${scrolled ? "py-2" : "py-5"}`}>
                <Link className="text-white font-extrabold text-3xl" to="/">START FRAMEWORK</Link>
                <ul className="flex space-x-4 ms-auto mt-2">
                    <li>
                        <NavLink
                            to={'/about'}
                            className={({ isActive }) =>
                                `text-white font-bold text-lg px-3 py-1 rounded transition-all duration-200 ${
                                    isActive ? 'bg-[rgb(26,188,156)] shadow-md' : 'hover:bg-[rgb(26,188,156)]/80'
                                }`
                            }
                        >
                            ABOUT
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to={'/portfolio'}
                            className={({ isActive }) =>
                                `text-white font-bold text-lg px-3 py-1 rounded transition-all duration-200 ${
                                    isActive ? 'bg-[rgb(26,188,156)] shadow-md' : 'hover:bg-[rgb(26,188,156)]/80'
                                }`
                            }
                        >
                            PORTFOLIO
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to={'/contacts'}
                            className={({ isActive }) =>
                                `text-white font-bold text-lg px-3 py-1 rounded transition-all duration-200 ${
                                    isActive ? 'bg-[rgb(26,188,156)] shadow-md' : 'hover:bg-[rgb(26,188,156)]/80'
                                }`
                            }
                        >
                            CONTACT
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
}