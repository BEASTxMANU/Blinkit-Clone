import React from 'react';
import { FiSearch, FiShoppingCart } from 'react-icons/fi';
import './Header.css';

const Header = ({ cartTotals }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">blinkit</div>
        
        <div className="location">
          <h3>Delivery in 20 minutes</h3>
          <p>Sector 62, Noida, Uttar Pradesh...</p>
        </div>

        <div className="search-container">
          <FiSearch className="search-icon" />
          <input 
            type="text" 
            className="search-input" 
            placeholder='Search "chocolate"'
          />
        </div>

        <button className="login-btn">Login</button>

        <button className="cart-btn">
          <FiShoppingCart className="cart-icon" />
          {cartTotals.count > 0 ? (
            <div className="cart-info">
              <span>{cartTotals.count} items</span>
              <span>₹{cartTotals.price}</span>
            </div>
          ) : (
            <span>My Cart</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
