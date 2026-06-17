import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:mutukudancan6@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Let's Work Together</h2>

        <div className="contact-grid">
          <div className="contact-info fade-in">
            <h3>Open to new roles and projects</h3>
            <p>
              Whether you need infrastructure support, a network rebuild, or a developer
              who understands both the server room and the codebase — reach out directly
              or send a message using the form.
            </p>

            <div className="contact-links">
              <a className="contact-link" href="mailto:mutukudancan6@gmail.com">
                <span className="icon">@</span>
                mutukudancan6@gmail.com
              </a>
              <a className="contact-link" href="tel:+254726263888">
                <span className="icon">#</span>
                +254 726 263 888
              </a>
              <a className="contact-link" href="https://github.com/Dancanmutuku" target="_blank" rel="noopener noreferrer">
                <span className="icon">&gt;</span>
                github.com/Dancanmutuku
              </a>
            </div>
          </div>

          <form className="contact-form fade-in" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required value={form.message} onChange={handleChange} placeholder="Tell me what you need help with..." />
            </div>

            <button type="submit" className="btn btn-primary form-submit">Send Message</button>

            {sent && (
              <div className="form-success">
                Your email client should now be open with this message ready to send.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
