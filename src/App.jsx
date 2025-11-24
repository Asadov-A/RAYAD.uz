import React from 'react'
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/home-page/Home'
import About from './pages/about-page/About'
import Amenities from './pages/amenities-page/Amenities'
import Contact from './pages/contact-page/Contact'
import Activities from './pages/activities-page/Activities'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about-us" element={<About />} />
      <Route path="/amenities" element={<Amenities />} />
      <Route path="/activities" element={<Activities />} />
      <Route path="/contact-us" element={<Contact />} />
    </Routes>
  )
}

export default App
