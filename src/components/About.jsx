import React from 'react';

const About = () => {
  const skills = [
    { name: 'Frontend', items: ['React.js', 'Vite', 'Tailwind CSS', 'Vanilla CSS', 'Material UI'] },
    { name: 'Backend', items: ['Node.js', 'Express', 'MySQL', 'Prisma', 'Golang'] },
    { name: 'AI & Tools', items: ['OpenAI API', 'Python', 'Gradio', 'Git/GitHub'] }
  ];

  return (
    <section id="about" className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>About Me</h2>
          <p style={{ color: 'var(--text-sub)', marginBottom: '1.5rem' }}>
            I am a passionate developer with a strong foundation in building dynamic web applications.
            With experience in various programming languages like JavaScript, Python, and Golang,
            I enjoy the challenge of learning new technologies and applying them to create impactful software.
          </p>
          <p style={{ color: 'var(--text-sub)' }}>
            My recent work involves integrating AI agents into everyday applications, such as expense trackers
            and customer service assistants, making technology more accessible and intelligent.
          </p>
        </div>
        <div style={{ display: 'grid', gap: '2rem' }}>
          {skills.map((category) => (
            <div key={category.name} className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
              <h4 style={{ color: 'var(--primary)', marginBottom: '0.75rem' }}>{category.name}</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {category.items.map((skill) => (
                  <span key={skill} style={{
                    background: 'rgba(255,255,255,0.05)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '2rem',
                    fontSize: '0.875rem',
                    border: '1px solid var(--border)'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
