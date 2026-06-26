import React from 'react'
import Categories from './Categories'
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <>
    <div id="carouselExampleIndicators" className="carousel slide">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
            <div className='banner p-3'>
                <h1 className='text-center'>Step Into Style</h1>
                <p className='text-center'>Premium Sneakers Designed For Comfort, Performance, and Street Ready Fashion.</p>
                <Link to='allproducts'><button>Shop Now</button></Link>
            </div>
    </div>
    <div className="carousel-item">
            <div className='banner'>
                <h1>Trending Sneakers</h1>
                <p>Discover The Most Loved Styles From Nike, Adidas, And Puma --- Built To Move With You.</p>
                <Link to='allproducts'><button>Shop Now</button></Link>
            </div>
    </div>
    <div className="carousel-item">
            <div className='banner'>
                <h1>Built For Every Step</h1>
                <p>Lightweight Design, Superior Cushioning, and All Day Comfort For Your LifeStyle.</p>
                <Link to='allproducts'><button>Shop Now</button></Link>
            </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
<Categories/>
</>
  )
}

export default Hero