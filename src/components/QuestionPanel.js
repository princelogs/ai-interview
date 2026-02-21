import { useState } from "react";

function QuestionPanel() {
    const [answer, setAnswer] = useState("");

    return (
        <div className="flex flex-col h-full justify-between">

            <div>
                <h2 className="text-2xl font-semibold mb-6">
                    Question 1 of 5
                </h2>

                <div className="bg-white/10 p-6 rounded-xl mb-6">
                    <p className="text-lg">
                        Tell me about yourself.
                    </p>
                </div>

                {/* Answer Box */}
                <textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                    className="w-full h-40 bg-black/40 border border-gray-600 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Submit Button */}
            <button className="mt-6 bg-blue-600 hover:bg-blue-700 transition-all py-3 rounded-xl font-semibold">
                Submit Answer
            </button>

        </div>
    );
}

export default QuestionPanel;