import React from 'react'
import './Contact.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'

function Contact() {
  return (
    <>
    <Header />
   <main>
    <h2>Creators</h2>
    <div className="contact-boxs">
      <div className="contact-box">
        <h2>Asadov Asadbek</h2>
        <p>developer</p>
      </div>

       <div className="contact-box">
        <h2>Asadova Rayyona</h2>
        <p>designer</p>
      </div>
    </div>
   </main>
    </>
  )
}

export default Contact