export default function Portfolio() {
  const projects = [
    { title: 'Project Alpha', desc: 'Modern web application', tech: 'React, Node.js' },
    { title: 'Project Beta', desc: 'Mobile app design', tech: 'React Native' },
    { title: 'Project Gamma', desc: 'E-commerce platform', tech: 'Next.js, Stripe' },
  ];

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '100px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>👋 Portfolio</h1>
        <p style={{ fontSize: '1.3rem', opacity: 0.9 }}>Create a portfolio website</p>
      </header>

      <section style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>
          Featured Projects
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {projects.map((proj, i) => (
            <div key={i} style={{
              background: 'white',
              padding: '30px',
              borderRadius: '15px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#667eea' }}>
                {proj.title}
              </h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>{proj.desc}</p>
              <p style={{ fontSize: '0.9rem', color: '#999' }}>{proj.tech}</p>
            </div>
          ))}
        </div>
      </section>

      
    </div>
  );
}