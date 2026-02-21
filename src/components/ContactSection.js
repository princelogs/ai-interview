// src/components/ContactSection.jsx
import React, { useState } from "react";

function ContactSection() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [submitStatus, setSubmitStatus] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            setSubmitStatus("Please fill all fields.");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setSubmitStatus("Message sent successfully!");
                setFormData({ name: "", email: "", message: "" });
            } else {
                setSubmitStatus("Failed to send message. Try again.");
            }
        } catch (error) {
            setSubmitStatus("Error connecting to server.");
        }
    };

    return (
        <section id="contact" style={styles.contactSection}>
            <h2 style={styles.title}>Contact Us</h2>
            <p style={styles.subtitle}>Have questions or want to connect? Fill the form below.</p>

            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    style={styles.input}
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    style={styles.input}
                />
                <textarea
                    name="message"
                    rows="5"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    style={styles.textarea}
                />
                <button type="submit" style={styles.submitBtn}>Send Message</button>
                {submitStatus && <p style={styles.status}>{submitStatus}</p>}
            </form>
        </section>
    );
}

const styles = {
    contactSection: {
        background: "#111827",
        color: "white",
        padding: "60px 20px",
        borderRadius: "20px",
        textAlign: "center",
    },
    title: {
        fontSize: "2.2rem",
        fontWeight: "bold",
        marginBottom: "10px",
    },
    subtitle: {
        fontSize: "1rem",
        color: "#cbd5e1",
        marginBottom: "30px",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        maxWidth: "500px",
        margin: "0 auto",
    },
    input: {
        width: "100%",
        padding: "15px",
        borderRadius: "10px",
        border: "1px solid #4f46e5",
        outline: "none",
        fontSize: "1rem",
        backgroundColor: "#1e293b",
        color: "white",
    },
    textarea: {
        width: "100%",
        padding: "15px",
        borderRadius: "10px",
        border: "1px solid #4f46e5",
        outline: "none",
        fontSize: "1rem",
        backgroundColor: "#1e293b",
        color: "white",
    },
    submitBtn: {
        padding: "15px 30px",
        background: "linear-gradient(135deg, #4f46e5, #6366f1)",
        color: "white",
        border: "none",
        borderRadius: "12px",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
    },
    status: {
        marginTop: "15px",
        color: "#60a5fa",
        fontWeight: "500",
    }
};

export default ContactSection;