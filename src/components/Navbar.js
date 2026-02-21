// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";

function Navbar({ isLoggedIn, onLogin, onSignup, onStartInterview }) {
    const [active, setActive] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);

    // Smooth Scroll
    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
            setActive(id);
            setMenuOpen(false);
        }
    };

    // Active link on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = ["home", "features", "about", "contact"];
            sections.forEach((sec) => {
                const element = document.getElementById(sec);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 150 && rect.bottom >= 150) {
                        setActive(sec);
                    }
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItem = (id, label) => (
        <li
            onClick={() => scrollToSection(id)}
            className={`cursor-pointer relative group transition ${active === id ? "text-white" : "text-gray-400"
                }`}
        >
            {label}
            <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 ${active === id ? "w-full" : "w-0 group-hover:w-full"
                    }`}
            ></span>
        </li>
    );

    return (
        <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-lg border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="text-xl font-bold text-white cursor-pointer">
                    🎤 Interview<span className="text-blue-500">AI</span>
                </div>

                {/* Desktop Links */}
                <ul className="hidden md:flex space-x-8 font-medium">
                    {navItem("home", "Home")}
                    {navItem("features", "Features")}
                    {navItem("about", "About")}
                    {navItem("contact", "Contact")}
                </ul>

                {/* Right Side Buttons */}
                <div className="hidden md:flex items-center space-x-4">
                    {!isLoggedIn ? (
                        <>
                            <button
                                onClick={onLogin}
                                className="text-gray-300 hover:text-white transition"
                            >
                                Sign In
                            </button>

                            <button
                                onClick={onSignup}
                                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition shadow-lg hover:scale-105"
                            >
                                Sign Up
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={onStartInterview}
                            className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg transition shadow-lg hover:scale-105"
                        >
                            Start Interview →
                        </button>
                    )}
                </div>

                {/* Mobile Hamburger */}
                <div className="md:hidden text-white">
                    <button onClick={() => setMenuOpen(!menuOpen)}>☰</button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-black/90 backdrop-blur-lg px-6 pb-6 space-y-4">
                    {navItem("home", "Home")}
                    {navItem("features", "Features")}
                    {navItem("about", "About")}
                    {navItem("contact", "Contact")}

                    <div className="pt-4 border-t border-gray-700">
                        {!isLoggedIn ? (
                            <>
                                <button
                                    onClick={onLogin}
                                    className="block w-full text-left py-2 text-gray-300"
                                >
                                    Sign In
                                </button>
                                <button
                                    onClick={onSignup}
                                    className="block w-full bg-blue-600 py-2 rounded-lg mt-2"
                                >
                                    Sign Up
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={onStartInterview}
                                className="block w-full bg-green-600 py-2 rounded-lg"
                            >
                                Start Interview →
                            </button>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;