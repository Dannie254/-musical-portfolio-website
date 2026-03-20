const blogPosts = [
  {
    id: 1,
    title: "The Journey of a Multi-Instrumentalist",
    excerpt: "From discovering his love for music to mastering piano, bass, and drums—my journey through the sounds of Nairobi and beyond.",
    date: "March 2026",
    category: "Journey",
    icon: "🎹"
  },
  {
    id: 2,
    title: "Finding My Voice as a Musical Director",
    excerpt: "What it means to lead a band, coordinate with artists, and bring a unified musical vision to life on stage.",
    date: "February 2026",
    category: "Leadership",
    icon: "🎼"
  },
  {
    id: 3,
    title: "The Art of Genre-Fluid Music",
    excerpt: "Breaking boundaries between genres and creating a unique sound that resonates with diverse audiences.",
    date: "January 2026",
    category: "Creative",
    icon: "♫"
  },
  {
    id: 4,
    title: "Music as Healing: My Mission",
    excerpt: "Exploring how music can inspire, heal, and create meaningful impact in communities across Kenya and Africa.",
    date: "December 2025",
    category: "Mission",
    icon: "💫"
  },
  {
    id: 5,
    title: "Behind the Scenes: Live Productions",
    excerpt: "A look at what happens before the spotlight—rehearsals, coordination, and the teamwork behind memorable performances.",
    date: "November 2025",
    category: "Behind the Scenes",
    icon: "🎤"
  },
  {
    id: 6,
    title: "Emerging as a Producer",
    excerpt: "Stepping into the world of music production, blending traditional instruments with modern soundscapes.",
    date: "October 2025",
    category: "Production",
    icon: "🎛️"
  }
]

export default function Blog() {
  return (
    <main style={{ paddingTop: '120px', paddingBottom: '60px', minHeight: '100vh' }}>
      <div className="floating-icons">
        <span className="floating-icon">♪</span>
        <span className="floating-icon">♫</span>
        <span className="floating-icon">♬</span>
        <span className="floating-icon">♩</span>
        <span className="floating-icon">♭</span>
        <span className="floating-icon">♯</span>
      </div>

      <div className="container">
        <div className="section-header">
          <h2>My Story</h2>
          <p>Thoughts, experiences, and reflections on my musical journey</p>
        </div>

        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-card-image">{post.icon}</div>
              <div className="blog-card-content">
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-card-meta">
                  <span>{post.date}</span>
                  <span>{post.category}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: '80px' }}>
          <div className="section-header">
            <h2>Teaching Philosophy</h2>
            <p>My approach to nurturing musicians</p>
          </div>
          <div style={{ 
            background: 'var(--bg-card)', 
            padding: '48px', 
            borderRadius: '16px', 
            border: '1px solid rgba(212, 168, 83, 0.2)',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            <p style={{ 
              fontSize: '1.1rem', 
              lineHeight: '1.9', 
              color: 'var(--text-secondary)',
              fontStyle: 'italic'
            }}>
              "I believe that music is both a technical skill and a form of personal expression, and effective teaching should nurture both aspects equally. My approach to teaching is centered on creating a supportive and engaging environment where students feel encouraged to explore, make mistakes, and grow with confidence."
            </p>
            <p style={{ 
              fontSize: '1.1rem', 
              lineHeight: '1.9', 
              color: 'var(--text-secondary)',
              marginTop: '24px'
            }}>
              I value a balance between structure and creativity. While it is important to build a strong foundation in technique and theory, I also encourage students to experiment, develop their own musical touch, and to get to connect emotionally with what they are playing. I understand every student learns differently, so I aim to adapt my teaching style to meet individual needs, strengths, and goals.
            </p>
            <p style={{ 
              fontSize: '1.1rem', 
              lineHeight: '1.9', 
              color: 'var(--text-secondary)',
              marginTop: '24px'
            }}>
              Moreover, I emphasize the importance of consistency, discipline, and collaboration. Music is not only an individual journey but also a shared experience, and learning to work with others is a key part of growth.
            </p>
            <p style={{ 
              fontSize: '1.1rem', 
              lineHeight: '1.9', 
              color: 'var(--text-secondary)',
              marginTop: '24px',
              fontWeight: '600',
              color: 'var(--accent-gold)'
            }}>
              Ultimately, my goal as a teacher is not just to develop skilled musicians, but to inspire confidence, creativity, and a lifelong appreciation for music.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
