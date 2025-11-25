import React from 'react'
import './Amenities.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'

function Amenities() {
  return (
    <>
    <Header />
     <section className="amenities-section">
        <div className="amenities-container">
          <h2 className="amenities-title">Amenities</h2>
          <p className="amenities-subtitle">RAYAT.UZ – Resort & Spa Hotel</p>

          <div className="amenities-content">
            <div className="amenities-list">
              <div className="amenity">
                <h3>🌿 Spa & Wellness</h3>
                <p>Relax with our full-service spa, massage rooms, and wellness treatments designed for your comfort.</p>
              </div>

              <div className="amenity">
                <h3>🏊 Pool & Recreation</h3>
                <p>Indoor and outdoor pools, jacuzzi, and fitness center for a complete recreational experience.</p>
              </div>

              <div className="amenity">
                <h3>🍽 Fine Dining</h3>
                <p>Enjoy authentic Uzbek cuisine and international dishes in our gourmet restaurants.</p>
              </div>

              <div className="amenity">
                <h3>🏞 Nature & Adventure</h3>
                <p>Guided hikes, mountain biking, and scenic trails right at our doorstep.</p>
              </div>

              <div className="amenity">
                <h3>💼 Conference & Events</h3>
                <p>Modern conference rooms and banquet halls suitable for meetings, weddings, and events.</p>
              </div>
            </div>

            <div className="amenities-images">
              <img 
                src="https://www.palaceresorts.com/hydrothermal_experience_palace_resorts_99165e43aa.webp" 
                alt="Resort Spa" 
              />
              <img 
                src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071" 
                alt="Swimming Pool" 
              />
            </div>
          </div>
        </div>
      </section>
    <Footer />
    </>
  )
}

export default Amenities