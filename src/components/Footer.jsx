import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const usefulLinks = ['Blog', 'Privacy', 'Terms', 'FAQs', 'Security', 'Contact', 'Partner', 'Franchise', 'Seller', 'Warehouse', 'Deliver', 'Resources', 'Recipes', 'Bistro', 'District', 'Blinkit Ambulance'];

const categories = [
  'Vegetables & Fruits', 'Dairy & Breakfast', 'Munchies',
  'Cold Drinks & Juices', 'Instant & Frozen Food', 'Tea, Coffee & Milk Drinks',
  'Bakery & Biscuits', 'Sweet Tooth', 'Atta, Rice & Dal',
  'Dry Fruits, Masala & Oil', 'Sauces & Spreads', 'Chicken, Meat & Fish',
  'Pharma & Wellness', 'Organic & Premium', 'Baby Care',
  'Personal Care', 'Cleaning Essentials', 'Home Furnishing & Decor',
  'Pet Care', 'Kitchen & Dining', 'Beauty & Cosmetics',
  'Books', 'Stationery Needs', 'Fashion & Accessories',
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo">blinkit</div>
            <p>© Blink Commerce Private Limited, 2016-2026</p>
            <p style={{ marginTop: 8 }}>
              "Blinkit" is owned & managed by "Blink Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to "GROFFR.COM" which is a real estate services business operated by "Redstone Consultancy Services Private Limited".
            </p>
          </div>

          <div className="footer-links">
            <h4>Useful Links</h4>
            <div className="footer-links-grid">
              {usefulLinks.map(link => (
                <a key={link} href="#">{link}</a>
              ))}
            </div>
          </div>

          <div className="footer-categories">
            <h4>Categories</h4>
            <div className="footer-categories-grid">
              {categories.map(cat => (
                <a key={cat} href="#">{cat}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Download App &nbsp; 📱 App Store &nbsp; ▶ Play Store</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
