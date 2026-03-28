import React from 'react';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <h2 className="gradient-text" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Hi there, I'm</h2>
          <h1 style={{ fontSize: '4.5rem', lineHeight: '1.1', marginBottom: '1.5rem' }}>
            Veronica Maya Santi
          </h1>
          <h3 style={{ fontSize: '2rem', color: 'var(--text-sub)', marginBottom: '2rem', fontWeight: '500' }}>
            Fullstack Developer & AI Enthusiast
          </h3>
          <p style={{ maxWidth: '600px', color: 'var(--text-sub)', marginBottom: '2.5rem', fontSize: '1.125rem' }}>
            I build modern, scalable web applications and integrate AI solutions to solve real-world problems. 
            Currently focused on creating seamless user experiences with React and robust backends with Node.js.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Let's Talk</a>
          </div>
        </div>
        <div className="hero-image-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="hero-image-wrapper">
            <img src={profileImg} alt="Veronica Maya Santi" className="hero-image" />
          </div>
        </div>
      </div>
      <div className="hero-bg"></div>
    </section>
  );
};

export default Hero;
