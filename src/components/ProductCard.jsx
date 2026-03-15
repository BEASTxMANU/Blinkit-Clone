import React from 'react';
import { FiClock } from 'react-icons/fi';
import './ProductCard.css';

const ProductCard = ({ product, onAdd, onRemove, cartQty }) => {
  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <span className="product-emoji">{product.emoji}</span>
      </div>

      <div className="product-delivery">
        <FiClock size={11} />
        <span>20 MINS</span>
      </div>

      <div className="product-name">{product.name}</div>
      <div className="product-qty">{product.qty}</div>

      <div className="product-footer">
        <span className="product-price">₹{product.price}</span>
        {cartQty > 0 ? (
          <div className="qty-controls">
            <button className="qty-btn" onClick={() => onRemove(product)}>−</button>
            <span className="qty-count">{cartQty}</span>
            <button className="qty-btn" onClick={() => onAdd(product)}>+</button>
          </div>
        ) : (
          <button className="add-btn" onClick={() => onAdd(product)}>ADD</button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
