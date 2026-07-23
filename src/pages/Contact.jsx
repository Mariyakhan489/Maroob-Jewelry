import SectionTitle from '../components/SectionTitle'
import ContactForm from '../components/ContactForm'
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi'

function Contact() {
  return (
    <main className="page">
      <section className="page-hero small-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Visit our showroom or reach out anytime</h1>
        </div>
      </section>

      <section className="section container contact-grid">
        <div className="contact-details">
          <SectionTitle eyebrow="Visit Us" title="Maroob Jewelry" text="Shop 6, Sector F-9, Phase 6, Hayatabad, Peshawar" />
          <div className="detail-card">
            <FiPhone />
            <div><strong>Phone</strong><p>+92 303 8629987</p></div>
          </div>
          <div className="detail-card">
            <FiMapPin />
            <div><strong>Location</strong><p>Shop 6, Sector F-9, Phase 6, Hayatabad, Peshawar</p></div>
          </div>
          <div className="detail-card">
            <FiClock />
            <div><strong>Business Hours</strong><p>Mon-Sat • 10:00 AM - 8:00 PM</p></div>
          </div>
          <div className="map-placeholder">
            <iframe
              title="Maroob Jewelry location"
              src="https://www.google.com/maps?q=Shop%206,%20Sector%20F-9,%20Phase%206,%20Hayatabad,%20Peshawar&z=15&output=embed"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  )
}

export default Contact
