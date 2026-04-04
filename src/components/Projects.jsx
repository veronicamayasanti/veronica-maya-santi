import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'AI Expense Tracker',
      description: 'A smart expense tracker that uses natural language processing to categorize and record transactions.',
      tech: ['React', 'Node.js', 'OpenAI', 'MySQL'],
      link: 'https://github.com/veronicamayasanti/ai-expense-tracker'
    },
    {
      title: 'AI WhatsApp Assistant',
      description: 'Intelligent WhatsApp bot for UMKM to handle customer inquiries and manage business data.',
      tech: ['WhatsApp API', 'Python', 'OpenAI'],
      link: 'https://github.com/veronicamayasanti/ai-whatsapp-umkm-assistant'
    },
    {
      title: 'Coffee Shop Assistant',
      description: 'An AI-driven assistant for managing coffee shop orders and customer interactions.',
      tech: ['Python', 'Gradio', 'AI'],
      link: 'https://github.com/veronicamayasanti/AI-Coffee-Shop-Assistant'
    },
    {
      title: 'ClassFinance',
      description: 'Financial management system for classroom funds, tracking contributions and expenses.',
      tech: ['React.js', 'Node.js', 'Tailwind CSS'],
      link: 'https://github.com/veronicamayasanti/ClassFinance'
    }
  ];

  return (
    <section id="projects" className="container">
      <h2 className="text-h2 section-title">Featured Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {projects.map((project, index) => (
          <div key={index} className="glass" style={{ 
            padding: '1.5rem', 
            borderRadius: '1.25rem', 
            display: 'flex', 
            flexDirection: 'column',
            transition: 'var(--transition)',
            cursor: 'default'
          }}>
            <h3 className="text-h3" style={{ color: 'var(--primary)', marginBottom: '0.75rem' }}>{project.title}</h3>
            <p className="text-p" style={{ marginBottom: '1.25rem', flex: '1', fontSize: '0.95rem' }}>{project.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
              {project.tech.map((t) => (
                <span key={t} style={{ fontSize: '0.7rem', opacity: '0.8', background: 'rgba(255,255,255,0.05)', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border)' }}>{t}</span>
              ))}
            </div>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: 'fit-content', padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
