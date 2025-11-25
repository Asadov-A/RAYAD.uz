import React from 'react'
import './Contact.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'

function Contact() {
  return (
    <>
    <Header />

   <main>
     <section id="contact-us">
  <div className="contact-wrap">

    {/* ЛЕВАЯ СТОРОНА */}
    <div className="contact-left">
      <h2>RAYAD</h2> 
      <h5>Resort &amp; Spa Hotel</h5>
      <p className='pretitle'>Have a question or want to book a stay? Send us a message.</p>

      <form id="contact-form">

        {/* Имя + Телефон */}
        <div className="form-row">
          <div className="form-col">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" type="text" placeholder="Your name" required />
          </div>

          <div className="form-col">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" placeholder="+998 90 123 45 67" />
          </div>
        </div>

        {/* Email */}
        <div className="form-row">
          <div className="form-col">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" required />
          </div>
        </div>

      </form>
    </div>

    {/* ПРАВАЯ СТОРОНА */}
    <div className="contact-right">

       <div className="info-block">
        <h3>Contact information</h3>
        <p><strong>Phone: </strong> +998 90 000 00 00</p>
        <p><strong>Email: </strong> info@rayat.uz</p>
        <p><strong>Address: </strong> RAYAD Resort &amp; Spa, Tashkent, Uzbekistan</p>
      </div>

      {/* Guests */}
      <div className="form-col">
        <label htmlFor="guests">Guests</label>
        <select id="guests" name="guests">
          <option value="1">1 guest</option>
          <option value="2" selected>2 guests</option>
          <option value="3">3 guests</option>
          <option value="4">4 guests</option>
          <option value="5+">5+ guests</option>
        </select>
      </div>

      {/* Message */}
      <div className="form-col">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Your message" required></textarea>
          <button type="submit" className="btn-send">Send Message</button>
      </div>

      
    </div>

  </div>

</section>
   </main>


    </>
  )
}

export default Contact