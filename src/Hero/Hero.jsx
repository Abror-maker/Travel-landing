import React from 'react'
import './Hero.css'
import About from '../About/About'
const Hero = () => {
  return (
    <div className='hero'>
      <div className="container">
        <div className="navbar">
            <a href="">Home</a>
            <a href={About}>About Us</a>
            <a href="">Tours</a>
            <a href="">Gallery</a>
            <a href="">Reviews</a>
            <a href="">Contact</a>
        </div>
        <div className="title"><h1 className='hero-nom'>Travel Time</h1>
        <p className='hero-text'>let's travel with us we will start a new adventure together with full of happiness and laugh</p>
        </div>
        <div className="button">
            <button className='hero_btn'>Join</button>
        </div>
      </div>
    </div>
  )
}

export default Hero
