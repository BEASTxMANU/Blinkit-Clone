import React from 'react';
import './CategoryCards.css';

const categories = [
  {
    id: 1,
    title: 'Pharmacy at your doorstep!',
    subtitle: 'Cough syrups, pain relief sprays & more',
    btnText: 'Order Now',
    emoji: '💊',
    className: 'pharmacy',
  },
  {
    id: 2,
    title: 'Pet care supplies at your door',
    subtitle: 'Food, treats, toys & more',
    btnText: 'Order Now',
    emoji: '🐶',
    className: 'pets',
  },
  {
    id: 3,
    title: 'No time for a diaper run?',
    subtitle: 'Get baby care essentials',
    btnText: 'Order Now',
    emoji: '👶',
    className: 'baby',
  },
];

const CategoryCards = () => {
  return (
    <div className="category-grid">
      {categories.map(cat => (
        <div key={cat.id} className={`category-card ${cat.className}`}>
          <h3>{cat.title}</h3>
          <p>{cat.subtitle}</p>
          <button className="category-card-btn">{cat.btnText}</button>
          <span className="category-card-emoji">{cat.emoji}</span>
        </div>
      ))}
    </div>
  );
};

export default CategoryCards;
