import React from 'react'
import './Footer.css'

function Footer() {
  return  (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-left">
          <h3>RAYAT Resort & Spa</h3>
          <p>
            2025 © All rights reserved. Luxury resort and spa in the mountains of Uzbekistan.
          </p>
        </div>

        <div className="footer-center">
          <h4>Contact Us</h4>
          <p>📞 +998 90 000 00 00</p>
          <p>📧 info@rayat.uz</p>
          <p>📍 Mountain Area, Near Parkent, Uzbekistan</p>
        </div>

        <div className="footer-right">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" target="_blank" rel="noreferrer">Facebook</a>
            <a href="#" target="_blank" rel="noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noreferrer">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer