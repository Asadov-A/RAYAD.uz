import React from 'react'
import './About.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'

function About() {
  return (
    <>
      <Header />
      
      <main className="about-section">
        <div className="about-container">
          <h2 className="about-title">About Us</h2>
          <p className="about-subtitle">RAYAD.UZ – Resort & Spa Hotel</p>

          <div className="about-content">
            <div className="about-text">
              <p>
                Founded in 2025, RAYAT.UZ Resort & Spa Hotel was created with one mission —
                to bring modern luxury, nature, and comfort together in one unforgettable place.
                Located in the peaceful mountain region of Uzbekistan, our resort blends
                contemporary architecture with local cultural touches, giving guests a unique
                retreat away from city noise.
              </p>

              <p>
                Our location offers direct access to crystal-clear air, panoramic landscapes,
                hiking routes, and natural springs. Visitors enjoy complete relaxation with
                world-class spa treatments, wellness programs, and fine dining inspired by
                traditional Uzbek cuisine.
              </p>

              <p>
                Today, RAYAT.UZ is known as one of the most stylish and innovative resorts in
                Central Asia — a place where families, travelers, and professionals can
                reconnect with nature, recharge their mind, and experience true hospitality.
              </p>

              <p className="about-location">
                <p> <strong>📍 Location:</strong> Mountain Area, Near Parkent, Uzbekistan  </p>
                 <p><strong>🌍 Coordinates:</strong> 41.3167° N, 69.7000° E</p>
              </p>
            </div>

            <div className="about-images">
            
              <img 
                src="https://assets.anantara.com/image/upload/q_auto,f_auto,c_limit,w_1045/media/minor/anantara/images/anantara-desaru-coast-resort-villas/offers/room-offer/anniversary-offer/ades_anniversary_offer_main_image_944x510.jpg" 
                alt="Spa area view" 
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default About
