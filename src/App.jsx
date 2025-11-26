import React from 'react'
import "./index.css"
import Hero from './Hero/Hero'
import Travel from './TravelGo/Travel'
import About from './About/About'
const App = () => {
  return (
    <div>
      <Hero/>
      <div className="artons"><h1>Arton</h1></div>
      <Travel/>
       <div className="artons"><h1>Arton</h1></div>
       <About/>
       <div className="artons"><h1>Arton</h1></div>
    </div>
  )
}

export default App
