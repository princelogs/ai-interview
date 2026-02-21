import React, { useState } from "react";

function AuthModal({ type, onClose, onAuthSuccess }) {
    const [isSignup, setIsSignup] = useState(type === "signup");

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

            <div className="bg-gray-900 w-[400px] p-8 rounded-2xl shadow-2xl border border-gray-700 relative">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold mb-6 text-center">
                    {isSignup ? "Create Account" : "Welcome Back"}
                </h2>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        onAuthSuccess();
                    }}
                    className="space-y-4"
                >
                    {isSignup && (
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full p-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            required
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full p-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full p-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />

                    <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition font-semibold">
                        {isSignup ? "Sign Up" : "Sign In"}
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-4 text-sm">
                    {isSignup ? "Already have an account?" : "Don't have an account?"}
                    <span
                        onClick={() => setIsSignup(!isSignup)}
                        className="text-blue-500 cursor-pointer ml-1"
                    >
                        {isSignup ? "Sign In" : "Sign Up"}
                    </span>
                </p>
            </div>
        </div>
    );
}

export default AuthModal;