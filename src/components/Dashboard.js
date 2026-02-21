import React from "react";

function Dashboard({ onStart }) {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-6">Welcome to Dashboard 🎉</h1>

            <div className="bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-700 w-[400px] text-center">
                <p className="mb-6 text-gray-400">
                    Ready to start your AI Interview session?
                </p>

                <button
                    onClick={onStart}
                    className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl transition hover:scale-105"
                >
                    Start Interview
                </button>
            </div>
        </div>
    );
}

export default Dashboard;