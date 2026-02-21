import React from "react";

function Hero() {
    return (
        <section
            id="home"
            className="h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-black via-gray-900 to-black px-6"
        >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-pulse">
                AI Powered Interview Experience
            </h1>

            <p className="text-gray-400 max-w-2xl mb-8">
                Practice interviews with real-time AI feedback, voice recognition,
                and camera-based analysis.
            </p>

            <div className="flex space-x-4">
                <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl transition hover:scale-105">
                    Explore Features
                </button>
            </div>
        </section>
    );
}

export default Hero;