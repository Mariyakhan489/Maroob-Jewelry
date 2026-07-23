import SectionTitle from '../components/SectionTitle'
import GalleryGrid from '../components/Gallery'

const galleryItems = [
  { title: 'Bridal Glow', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80' },
  { title: 'Golden Charm', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80' },
  { title: 'Pearl Collection', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80' },
  { title: 'Luxury Stack', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80' },
  { title: 'Elegant Drop', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80' },
  { title: 'Modern Ring', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80' },
]

function GalleryPage() {
  return (
    <main className="page">
      <section className="page-hero small-hero">
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <h1>Moments of elegance captured beautifully</h1>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Showcase" title="Explore our signature jewelry moments" />
        <GalleryGrid items={galleryItems} />
      </section>
    </main>
  )
}

export default GalleryPage
