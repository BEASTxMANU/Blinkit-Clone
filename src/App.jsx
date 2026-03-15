import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Banner from './components/Banner'
import CategoryCards from './components/CategoryCards'
import ProductScroller from './components/ProductScroller'
import Footer from './components/Footer'
import { productSections } from './data/products'

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem && existingItem.quantity === 1) {
        return prevCart.filter(item => item.id !== product.id)
      }
      return prevCart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    })
  }

  const getCartTotals = () => {
    return cart.reduce((totals, item) => ({
      count: totals.count + item.quantity,
      price: totals.price + (item.price * item.quantity)
    }), { count: 0, price: 0 })
  }

  const totals = getCartTotals()

  return (
    <div className="app-container">
      <Header cartTotals={totals} />

      <main className="main-content">
        <Banner />
        <CategoryCards />

        {productSections.map(section => (
          <ProductScroller
            key={section.id}
            title={section.title}
            products={section.products}
            cart={cart}
            onAdd={addToCart}
            onRemove={removeFromCart}
          />
        ))}
      </main>

      <Footer />
    </div>
  )
}

export default App
