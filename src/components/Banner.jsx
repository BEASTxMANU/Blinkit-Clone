import React from 'react';
import './Banner.css';

const Banner = () => {
  return (
    <div className="banner">
      <div className="banner-text">
        <h1>Stock up on daily essentials</h1>
        <p>Get farm-fresh goodness &amp; a range of exotic fruits, vegetables, eggs &amp; more</p>
        <button className="banner-btn">Shop Now</button>
      </div>
      <div className="banner-image-emoji" style={{ fontSize: '80px' }}>
        🥦🥕🍅🧀🥚
      </div>
    </div>
  );
};

export default Banner;
