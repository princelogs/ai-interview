import React, { useState, useRef, useEffect } from "react";

function Interview({ onBack }) {
    const [answer, setAnswer] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [result, setResult] = useState(null);

    const recognitionRef = useRef(null);
    const question = "What is OOP in Python?";

    useEffect(() => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech Recognition not supported. Please use Google Chrome.");
            return;
        }

        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.lang = "en-US";
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;

        recognitionRef.current.onstart = () => setIsListening(true);

        recognitionRef.current.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setAnswer(transcript);
        };

        recognitionRef.current.onerror = (event) => {
            alert("Speech error: " + event.error);
            setIsListening(false);
        };

        recognitionRef.current.onend = () => setIsListening(false);
    }, []);

    const startListening = () => {
        if (recognitionRef.current) {
            recognitionRef.current.start();
        }
    };

    const submitAnswer = async () => {
        if (!answer.trim()) {
            alert("Please enter or speak your answer first.");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/evaluate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ answer }),
            });

            const data = await response.json();
            setResult(data);
        } catch (error) {
            alert("Backend not connected. Make sure server is running.");
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <button onClick={onBack} style={styles.backButton}>
                    ← Back to Dashboard
                </button>

                <h1 style={styles.title}>🎤 AI Interview Platform</h1>

                <div style={styles.questionBox}>
                    <h3 style={{ marginBottom: "8px" }}>Question</h3>
                    <p>{question}</p>
                </div>

                <textarea
                    rows="5"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type or speak your answer..."
                    style={styles.textarea}
                />

                <div style={styles.buttonRow}>
                    <button
                        onClick={startListening}
                        disabled={isListening}
                        style={{
                            ...styles.micButton,
                            backgroundColor: isListening ? "#ef4444" : "#6366f1",
                        }}
                    >
                        {isListening ? "Listening..." : "🎤 Start Speaking"}
                    </button>

                    <button onClick={submitAnswer} style={styles.submitButton}>
                        Submit Answer
                    </button>
                </div>

                {result && (
                    <div style={styles.resultBox}>
                        <h3>Result</h3>
                        <p>
                            <strong>Score:</strong> {result.score}
                        </p>
                        <p>
                            <strong>Feedback:</strong> {result.feedback}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    backButton: {
        marginBottom: "15px",
        background: "#111827",
        color: "white",
        padding: "8px 15px",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer",
    },
    page: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3a8a, #6d28d9)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
    },
    card: {
        background: "#ffffff",
        padding: "80px",
        borderRadius: "20px",
        width: "100%",
        maxWidth: "700px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    },
    title: {
        marginBottom: "20px",
        color: "#111827",
    },
    questionBox: {
        background: "#f3f4f6",
        color: "#111827",  // Add this line
        padding: "15px",
        borderRadius: "12px",
        marginBottom: "20px",
    },
    textarea: {
        width: "100%",
        padding: "15px",
        borderRadius: "12px",
        border: "1px solid #d1d5db",
        marginBottom: "20px",
        fontSize: "14px",
        outline: "none",
        color: "#111827", // dark text color
        backgroundColor: "#ffffff", // white background
    },
    buttonRow: {
        display: "flex",
        justifyContent: "space-between",
        gap: "10px",
    },
    micButton: {
        flex: 1,
        color: "white",
        padding: "12px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
    },
    submitButton: {
        flex: 1,
        backgroundColor: "#10b981",
        color: "white",
        padding: "12px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
    },
    resultBox: {
        marginTop: "25px",
        background: "#ecfdf5",
        color: "#065f46", // dark green text for better contrast
        padding: "15px",
        borderRadius: "12px",
    },
};

export default Interview;