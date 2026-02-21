import React from "react";

function FeatureSection() {
  const features = [
    {
      icon: "🎤",
      title: "Voice & Speech Recognition",
      desc: "Speak your answers and our AI will capture, transcribe, and evaluate in real-time."
    },
    {
      icon: "📝",
      title: "Text Input Answers",
      desc: "Prefer typing? Type your answers and get the same AI-based evaluation."
    },
    {
      icon: "📊",
      title: "Score & Analytics",
      desc: "Instant scoring, strengths, weaknesses, and suggestions for every answer."
    },
    {
      icon: "💡",
      title: "Skill Improvement Tips",
      desc: "AI recommends learning tips to strengthen weak areas and improve performance."
    },
    {
      icon: "🧠",
      title: "Adaptive Question Difficulty",
      desc: "Questions adjust automatically to your skill level for a realistic challenge."
    },
    {
      icon: "⏱",
      title: "Timed Mock Interviews",
      desc: "Simulate real interview conditions with timed question sets."
    },
    {
      icon: "📄",
      title: "Detailed Reports",
      desc: "Download full performance reports for review and preparation tracking."
    },
    {
      icon: "🌐",
      title: "Multiple Job Roles",
      desc: "Supports Java, Python, Web Development, and other technical roles."
    },
    {
      icon: "🔄",
      title: "Retry & Progress Tracking",
      desc: "Track your progress and retry previous questions to improve performance."
    }
  ];

  return (
    <section id="features" style={styles.featureSection}>
      <h2 style={styles.title}>Premium AI Interview Features</h2>
      <div style={styles.featureList}>
        {features.map((f, idx) => (
          <div key={idx} style={styles.featureItem}>
            <div style={styles.icon}>{f.icon}</div>
            <h3 style={styles.featureTitle}>{f.title}</h3>
            <p style={styles.featureDesc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  featureSection: {
    background: "linear-gradient(135deg, #4f46e5, #6366f1)",
    padding: "60px 20px",
    borderRadius: "20px",
    marginBottom: "50px",
    color: "white",
    textAlign: "center",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "50px",
    textShadow: "2px 2px 10px rgba(0,0,0,0.3)",
  },
  featureList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
  },
  featureItem: {
    background: "rgba(255,255,255,0.05)", // translucent glass effect
    backdropFilter: "blur(10px)", // blur background
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.2)",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.3)",
    textAlign: "center",
    transition: "all 0.3s ease-in-out",
    cursor: "pointer",
  },
  icon: {
    fontSize: "2rem",
    marginBottom: "15px",
    transition: "transform 0.3s",
  },
  featureTitle: {
    fontSize: "1.25rem",
    fontWeight: "600",
    marginBottom: "10px",
  },
  featureDesc: {
    fontSize: "0.95rem",
    lineHeight: "1.6",
    color: "#e0e7ff",
  },
};

// Hover animation for cards
// You can also implement via CSS classes if you prefer
// Here we’ll simulate with JS inline style (works in real JSX with some tweaks)
styles.featureItem[":hover"] = {
  transform: "translateY(-10px) scale(1.05)",
  boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
};

export default FeatureSection;