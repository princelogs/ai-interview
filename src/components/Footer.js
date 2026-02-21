// src/components/Footer.jsx
import React from "react";

function Footer() {
    return (
        <footer style={styles.footer}>
            <div style={styles.container}>
                {/* Logo & Info */}
                <div style={styles.section}>
                    <h2 style={styles.logo}>🎤 Interview<span style={{ color: "#4f46e5" }}>AI</span></h2>
                    <p style={styles.text}>
                        AI Interview Platform helps you practice interviews, get instant feedback, and improve your skills for real job interviews.
                    </p>
                </div>

                {/* Quick Links */}
                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>Quick Links</h3>
                    <ul style={styles.linkList}>
                        <li><a href="#home" style={styles.link}>Home</a></li>
                        <li><a href="#features" style={styles.link}>Features</a></li>
                        <li><a href="#about" style={styles.link}>About</a></li>
                        <li><a href="#contact" style={styles.link}>Contact</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div style={styles.section}>
                    <h3 style={styles.sectionTitle}>Contact</h3>
                    <p style={styles.text}>Email: support@interviewai.com</p>
                    <p style={styles.text}>Phone: +91 9876543210</p>
                    <div style={styles.socials}>
                        {/* <a href="#" style={styles.socialLink}>🐦</a>
                        <a href="#" style={styles.socialLink}>💼</a>
                        <a href="#" style={styles.socialLink}>📘</a> */}
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div style={styles.bottom}>
                <p>© 2026 InterviewAI. All rights reserved.</p>
            </div>
        </footer>
    );
}

const styles = {
    footer: {
        background: "#111827",
        color: "white",
        padding: "60px 20px 20px 20px",
        borderTopLeftRadius: "20px",
        borderTopRightRadius: "20px",
    },
    container: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "40px",
        marginBottom: "30px",
    },
    section: {
        textAlign: "left",
    },
    logo: {
        fontSize: "1.8rem",
        fontWeight: "bold",
        marginBottom: "15px",
    },
    text: {
        fontSize: "0.95rem",
        lineHeight: "1.6",
        color: "#cbd5e1",
    },
    sectionTitle: {
        fontSize: "1.1rem",
        fontWeight: "600",
        marginBottom: "10px",
    },
    linkList: {
        listStyle: "none",
        padding: 0,
    },
    link: {
        display: "block",
        textDecoration: "none",
        color: "#cbd5e1",
        marginBottom: "8px",
        transition: "0.3s",
    },
    socials: {
        display: "flex",
        gap: "15px",
        marginTop: "10px",
    },
    socialLink: {
        fontSize: "1.3rem",
        color: "#cbd5e1",
        transition: "0.3s",
    },
    bottom: {
        borderTop: "1px solid #374151",
        paddingTop: "15px",
        textAlign: "center",
        fontSize: "0.85rem",
        color: "#9ca3af",
    },
};

export default Footer;