import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="container">
      <div className="glass" style={{ padding: '4rem', borderRadius: '2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Get In Touch</h2>
        <p style={{ color: 'var(--text-sub)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          Have a project in mind or just want to say hi? My inbox is always open!
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          <a href="mailto:veronicamayasanti@gmail.com" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
            Send an Email
          </a>
          <a href="https://github.com/veronicamayasanti" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '1rem 2rem' }}>
            GitHub Profile
          </a>
          <a href="https://www.linkedin.com/in/veronica-maya-santi-195440237" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '1rem 2rem' }}>
            LinkedIn
          </a>
        </div>
        
        <div className="social-links" style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <a href="https://www.instagram.com/vemay_15/" target="_blank" rel="noopener noreferrer" className="social-link">Instagram</a>
          <a href="https://www.threads.net/@vemay_15" target="_blank" rel="noopener noreferrer" className="social-link">Threads</a>
          <a href="https://www.tiktok.com/@vemay_15" target="_blank" rel="noopener noreferrer" className="social-link">TikTok</a>
        </div>
      </div>

      <footer style={{ marginTop: '6rem', padding: '2rem 0', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-sub)' }}>
        <p>&copy; {new Date().getFullYear()} Veronica Maya Santi. Made with React</p>
      </footer>
    </section>
  );
};

export default Contact;
