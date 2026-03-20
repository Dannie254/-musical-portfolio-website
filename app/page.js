export default function Home() {
  return (
    <main>
      <div className="floating-icons">
        <span className="floating-icon">♪</span>
        <span className="floating-icon">♫</span>
        <span className="floating-icon">♬</span>
        <span className="floating-icon">♩</span>
        <span className="floating-icon">♭</span>
        <span className="floating-icon">♯</span>
        <span className="floating-icon">♮</span>
        <span className="floating-icon">🎵</span>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/25497368840" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          backgroundColor: '#25D366',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '30px',
          boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
          zIndex: '1000',
          textDecoration: 'none'
        }}
        aria-label="Contact on WhatsApp"
      >
        💬
      </a>

      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <p className="subtitle">Nairobi-Based Musician</p>
              <h1>Daniel <span>Kyama</span></h1>
              <p className="tagline">
                Multi-instrumentalist & emerging producer known for creative, 
                genre-fluid approach and strong musical leadership. Passionate about 
                using music to inspire, heal, and create meaningful impact.
              </p>
              <div className="hero-buttons">
                <a href="/gallery" className="btn btn-primary">View My Work</a>
                <a href="https://wa.me/25497368840" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ borderColor: '#25D366', color: '#25D366' }}>WhatsApp Me</a>
              </div>
              <div className="instruments">
                <div className="instrument-badge">🎹 Piano</div>
                <div className="instrument-badge">🎸 Bass</div>
                <div className="instrument-badge">🥁 Drums</div>
                <div className="instrument-badge">🎛️ Production</div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-circle"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Musical Leadership</h2>
            <p>Bringing vision and excellence to every performance</p>
          </div>
          <div className="blog-grid">
            <div className="blog-card">
              <div className="blog-card-image">🎼</div>
              <div className="blog-card-content">
                <h3>Musical Director</h3>
                <p>
                  Serving as Musical Director for multiple live productions, 
                  leading bands and coordinating with artists to deliver 
                  unforgettable musical experiences.
                </p>
              </div>
            </div>
            <div className="blog-card">
              <div className="blog-card-image">🎤</div>
              <div className="blog-card-content">
                <h3>Performance Experience</h3>
                <p>
                  Performed alongside leading artists in Nairobi&apos;s vibrant 
                  music scene, bringing versatility and passion to every stage.
                </p>
              </div>
            </div>
            <div className="blog-card">
              <div className="blog-card-image">💫</div>
              <div className="blog-card-content">
                <h3>Mission</h3>
                <p>
                  Using music as a force for good—inspiring audiences, 
                  healing through melody, and creating meaningful impact 
                  in communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
