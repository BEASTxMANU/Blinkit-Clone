import React, { useRef } from 'react';
import { FiChevronRight } from 'react-icons/fi';
import ProductCard from './ProductCard';
import './ProductScroller.css';

const ProductScroller = ({ title, products, cart, onAdd, onRemove }) => {
  const scrollRef = useRef(null);

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  const getCartQty = (productId) => {
    const item = cart.find(c => c.id === productId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="product-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <span className="see-all-link">see all</span>
      </div>

      <div className="scroller-wrapper">
        <div className="products-row" ref={scrollRef}>
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
              onRemove={onRemove}
              cartQty={getCartQty(product.id)}
            />
          ))}
        </div>
        <button className="scroll-btn" onClick={scrollRight} aria-label="Scroll Right">
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
};

export default ProductScroller;
