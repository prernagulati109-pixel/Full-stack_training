import React from 'react'

function Contact() {
  return (
     <div>
      <section id="contact">
        <h2>Contact Me</h2>

        <form className="contact-form">
          <label>Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Message</label>
          <textarea rows="4" placeholder="Your message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  )
}

export default Contact
