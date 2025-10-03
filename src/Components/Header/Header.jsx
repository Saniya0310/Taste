import React from 'react'
import { assets } from '../../assets/assets';
import './Header.css'
const Header = () => {
  return (
    <div className='header'>
        <div className="header-content">
            <h2>"A taste you'll never forget."</h2>
            <p>Welcome to a place where flavor meets passion.
Every dish is crafted with care, seasoned with tradition, and served with love.
We use only the freshest ingredients to bring out authentic, unforgettable taste.
From the first bite to the last, every moment is a celebration of food.
Let your senses guide you through a journey of bold spices and comforting aromas.
Whether you're craving something classic or something new, we’ve got it all.
Come hungry, leave delighted — because here, food isn't just eaten, it's experienced.
</p>
<button>View Menu</button>
        </div>
         <img src={assets.header_img} alt="" className='header-bg-image'/>
      
    </div>
  )
}

export default Header
