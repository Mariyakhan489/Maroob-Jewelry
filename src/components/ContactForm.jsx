import { useState } from 'react'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Name
          <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" required />
        </label>
      </div>
      <label>
        Subject
        <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="How can we help?" required />
      </label>
      <label>
        Message
        <textarea rows="5" name="message" value={formData.message} onChange={handleChange} placeholder="Write your message" required />
      </label>
      <button type="submit" className="btn btn-primary">
        {submitted ? 'Message Sent' : 'Send Message'}
      </button>
      {submitted ? (
        <p className="form-success" aria-live="polite">
          Thank you! Your message has been received and our team will get back to you soon.
        </p>
      ) : null}
    </form>
  )
}

export default ContactForm
