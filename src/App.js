import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AuthModal from "./components/AuthModal";
import Dashboard from "./components/Dashboard";
import Interview from "./components/Interview";
import FeatureSection from "./components/FeatureSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showModal, setShowModal] = useState(null);
  const [startInterview, setStartInterview] = useState(false);

  return (
    <div className="bg-black text-white min-h-screen">

      {/* Before Login */}
      {!isLoggedIn && (
        <>
          <Navbar
            isLoggedIn={false}
            onLogin={() => setShowModal("login")}
            onSignup={() => setShowModal("signup")}
          />
          <Hero />
        </>
      )}

      {/* After Login but Interview Not Started */}
      {isLoggedIn && !startInterview && (
        <Dashboard onStart={() => setStartInterview(true)} />
      )}

      {/* Interview Screen */}
      {/* {isLoggedIn && startInterview && <Interview />} */}
      {isLoggedIn && startInterview && (
        <Interview onBack={() => setStartInterview(false)} />
      )}

      {/* Auth Modal */}
      {showModal && (
        <AuthModal
          type={showModal}
          onClose={() => setShowModal(null)}
          onAuthSuccess={() => {
            setIsLoggedIn(true);
            setShowModal(null);
          }}
        />
      )}
      <FeatureSection/>
      <AboutSection/>
      <ContactSection/>
      <Footer/>
    </div>

  );
}

export default App;