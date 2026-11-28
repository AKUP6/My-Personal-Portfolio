import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = `Portfolio message from ${form.name}`
    const body = `${form.message}\n\n${form.name}\n${form.email}`
    window.location.href = `mailto:matthew.li.mql2@yale.edu?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('Opening your email app to send this message…')
  }

  return (
    <section className="section contact-section">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-details">
          <p><strong>Email:</strong> <a href="mailto:matthew.li.mql2@yale.edu">matthew.li.mql2@yale.edu</a></p>
          <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/matthew-li-b88072383" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Name
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>
          </div>
          <label>
            Message
            <textarea
              name="message"
              placeholder="How can I help?"
              rows="5"
              value={form.message}
              onChange={handleChange}
            />
          </label>
          <div className="form-actions">
            <button type="submit" className="btn">Send</button>
          </div>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  )
}


