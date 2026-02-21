// src/components/AboutSection.jsx
import React from "react";

function AboutSection() {
  return (
    <section id="about" style={styles.aboutSection}>
      <div style={styles.container}>
        {/* Text Content */}
        <div style={styles.textContainer}>
          <h2 style={styles.title}>About InterviewAI</h2>
          <p style={styles.subtitle}>
            InterviewAI is a cutting-edge AI-driven platform designed to help
            candidates practice interviews, get instant feedback, and improve
            their skills for real-world job opportunities.
          </p>
          <ul style={styles.featuresList}>
            <li>🎤 Voice-based interview practice</li>
            <li>📝 Text answers and evaluation</li>
            <li>📊 Instant score, strengths, and weaknesses</li>
            <li>💡 Personalized improvement suggestions</li>
            <li>🌐 Supports multiple job roles & levels</li>
          </ul>
        </div>

        {/* Image / Illustration */}
        <div style={styles.imageContainer}>
          <img
            src="https://images.unsplash.com/photo-1605902711622-cfb43c443d8f?auto=format&fit=crop&w=600&q=80"
            alt="AI Interview"
            style={styles.image}
          />
        </div>
      </div>
    </section>
  );
}

const styles = {
  aboutSection: {
    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
    padding: "80px 20px",
    color: "white",
    borderRadius: "20px",
    marginBottom: "50px",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "50px",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  textContainer: {
    textAlign: "left",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "20px",
    textShadow: "2px 2px 10px rgba(0,0,0,0.3)",
  },
  subtitle: {
    fontSize: "1.1rem",
    lineHeight: "1.8",
    marginBottom: "20px",
  },
  featuresList: {
    listStyle: "none",
    padding: 0,
    fontSize: "1rem",
    lineHeight: "1.6",
    color: "#e0e7ff",
  },
  imageContainer: {
    display: "flex",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    maxWidth: "400px",
    borderRadius: "20px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.5)",
    transition: "transform 0.3s",
  },
};

export default AboutSection;