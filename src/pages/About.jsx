import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'

function About() {
  return (
    <main className="page">
      <section className="page-hero small-hero">
        <div className="container">
          <p className="eyebrow">About Maroob</p>
          <h1>Our story begins with friendship and elegance</h1>
        </div>
      </section>

      <section className="section container about-grid">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}>
          <SectionTitle eyebrow="The Brand" title="A trusted local jewelry house" text="Maroob Jewelry was founded by two best friends who transformed their shared passion for beautiful jewelry into a trusted local brand. Every collection reflects elegance, quality, creativity, and lasting friendships." />
          <p className="about-copy">Their goal is to provide beautiful, affordable, and premium-quality jewelry for every occasion while delivering exceptional customer service.</p>
        </motion.div>
        <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80" alt="Maroob jewelry collection" className="about-image" loading="lazy" />
      </section>

      <section className="section container">
        <div className="story-grid three-col">
          <div className="story-card">
            <h3>Mission</h3>
            <p>To make premium jewelry accessible while preserving artistry and trust.</p>
          </div>
          <div className="story-card">
            <h3>Vision</h3>
            <p>To become a cherished jewelry destination celebrated for sophistication and care.</p>
          </div>
          <div className="story-card">
            <h3>Values</h3>
            <p>Integrity, creativity, friendship, and elegance shape every piece we create.</p>
          </div>
        </div>
      </section>

      <section className="section container timeline-section">
        <SectionTitle eyebrow="Our Journey" title="From a shared dream to a growing legacy" />
        <div className="timeline">
          <div><strong>2019</strong><span>Founded by two best friends.</span></div>
          <div><strong>2021</strong><span>Expanded into bridal and gift collections.</span></div>
          <div><strong>2024</strong><span>Established as a trusted local luxury jewelry brand.</span></div>
        </div>
      </section>

      <section className="section container counters">
        <div><strong>15+</strong><span>Collections</span></div>
        <div><strong>500+</strong><span>Happy Clients</span></div>
        <div><strong>4.9/5</strong><span>Average Rating</span></div>
      </section>
    </main>
  )
}

export default About
