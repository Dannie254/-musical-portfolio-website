import Image from 'next/image'

const galleryItems = [
  {
    id: 1,
    title: "GIM Concert Preparations",
    category: "Concert",
    description: "Preparing for GIM concert January 2026",
    src: "/gallery/Gim concert preparations.mp4"
  },
  {
    id: 2,
    title: "GIM Concert Project",
    category: "Concert",
    description: "GIM concert project footage",
    src: "/gallery/GIM concert project.mp4"
  },
  {
    id: 3,
    title: "With Levi Wataka",
    category: "Performance",
    description: "Performing alongside Levi Wataka at GIM concert",
    src: "/gallery/With LEVI WATAKA.jpeg"
  },
  {
    id: 4,
    title: "Limitless Worship Season 3 - MD",
    category: "Musical Direction",
    description: "Musical Director for Limitless worship season 3",
    src: "/gallery/Limitless Worship sn 3 MD.JPG"
  },
  {
    id: 5,
    title: "Limitless Worship",
    category: "Worship",
    description: "Limitless worship session",
    src: "/gallery/Limitless worship sn.JPG"
  },
  {
    id: 6,
    title: "Old School Days",
    category: "Memories",
    description: "From the old school days",
    src: "/gallery/OLD SCHOOL DAY.jpg"
  },
  {
    id: 7,
    title: "Service Preparations",
    category: "Performance",
    description: "Preparing for service",
    src: "/gallery/Service preparations.mp4"
  },
  {
    id: 8,
    title: "The Alabaster Band",
    category: "Band",
    description: "The Alabaster band",
    src: "/gallery/THE ALABASTER BAND.jpg"
  },
  {
    id: 9,
    title: "MD for Alabaster",
    category: "Musical Direction",
    description: "Musical Director for Alabaster",
    src: "/gallery/MD for ALABASTER.jpg"
  },
  {
    id: 10,
    title: "On Second Keys",
    category: "Performance",
    description: "Playing on second keys",
    src: "/gallery/ON SECOND KEYS.jpg"
  },
  {
    id: 11,
    title: "Bassist",
    category: "Performance",
    description: "On the bass",
    src: "/gallery/BASSISTE.jpg"
  },
  {
    id: 12,
    title: "First Gig in Nairobi",
    category: "Milestone",
    description: "My first gig in Nairobi",
    src: "/gallery/MY FIRST GIG IN NAIROBI.jpg"
  }
]

export default function Gallery() {
  return (
    <main style={{ paddingTop: '120px', paddingBottom: '60px', minHeight: '100vh' }}>
      <div className="floating-icons">
        <span className="floating-icon">♪</span>
        <span className="floating-icon">♫</span>
        <span className="floating-icon">♬</span>
        <span className="floating-icon">♩</span>
      </div>

      <div className="container">
        <div className="section-header">
          <h2>Past Works</h2>
          <p>A collection of performances, productions, and musical moments</p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-item">
              {item.src.endsWith('.mp4') ? (
                <video 
                  src={item.src}
                  controls
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <Image 
                  src={item.src}
                  alt={item.title}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              )}
              <div className="gallery-item-overlay">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
