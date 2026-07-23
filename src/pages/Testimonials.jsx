import SectionTitle from '../components/SectionTitle'
import testimonials from '../data/testimonials'

function Testimonials() {
  return (
    <main className="page">
      <section className="page-hero small-hero">
        <div className="container">
          <p className="eyebrow">Testimonials</p>
          <h1>Kind words from those we delight</h1>
        </div>
      </section>

      <section className="section container testimonial-page-grid">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="testimonial-card large">
            <p className="stars">★★★★★</p>
            <p>“{testimonial.quote}”</p>
            <h3>{testimonial.name}</h3>
            <span>{testimonial.role}</span>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Testimonials
