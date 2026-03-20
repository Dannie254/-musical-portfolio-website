import './globals.css'

export const metadata = {
  title: 'Daniel Kyama | Nairobi-Based Musician & Producer',
  description: 'Multi-instrumentalist, pianist, bassist, and drummer. Musical Director and emerging producer from Nairobi, Kenya.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <div className="container">
            <a href="/" className="logo">DK</a>
            <ul className="nav-links">
              <li><a href="/">Home</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/gallery">Gallery</a></li>
            </ul>
          </div>
        </nav>
        {children}
        <footer>
          <div className="container">
            <div className="social-links">
              <a href="https://wa.me/25497368840" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={{ color: '#25D366' }}>💬</a>
              <a href="#" aria-label="Instagram">♫</a>
              <a href="#" aria-label="Twitter">♪</a>
              <a href="#" aria-label="YouTube">♬</a>
            </div>
            <p>© 2026 Daniel Kyama. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
