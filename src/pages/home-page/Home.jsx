import React from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'

function Home() {
  return (
    <>
    <Header />
    
    <main>
      <section className="sect-1">
        <h1>Welcome to</h1>
        <h2>RAYAD</h2>
        <p>Resort <span>&</span> Spa Hotel</p>
      </section>
    </main>

    <Footer />
    </>
  )
}

export default Home