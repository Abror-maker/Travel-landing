import React from 'react'
import './travel.css'
import img1 from "./card1.jpg"
import img2 from "./card2.jpg"
import img3 from "./card3.jpg"
import img4 from "./card4.jpg"
const Travel = () => {
  return (
    <div className='travel-bg'>
      <div className="container">
        <h1 className='travel-title'>Where do you want to go</h1>
      <div className="cards">
        <div className="card"><div className="img"><img src={img1} alt="" /></div>
            
        <h1>Mountain</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo sit nulla, voluptates omnis soluta dicta aperiam quis eum, a vitae fugiat optio deleniti qui maiores?</p>
        <button className='btn'>Read More</button>
        </div>
        <div className="card"><div className="img"><img src={img2} alt="" /></div>
        
        <h1>Mountain</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium, reiciendis possimus. Nihil nisi nobis provident quisquam et repellendus possimus quod, voluptatibus quia. Sint, sed et?</p>
        <button className='btn'>Read More</button>
        </div>
        <div className="card"><div className="img"><img src={img3} alt="" /></div>
        
        <h1>Mountain</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto nam corrupti nostrum excepturi non ut cum! Cum eveniet culpa quo vero ipsum explicabo dolorum consectetur!</p>
        <button className='btn'>Read More</button>
        </div>
        <div className="card"><div className="img"><img src={img4} alt="" /></div>
        
        <h1>Mountain</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Distinctio modi voluptatum ut beatae molestias doloremque eum harum debitis porro facilis assumenda voluptatibus ipsum, alias ipsa.</p>
        <button className='btn'>Read More</button>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Travel
