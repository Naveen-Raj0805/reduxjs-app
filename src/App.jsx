import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProductCard from './Redux/ProductCard';
import Cart from './Redux/Cart';
import products from './Redux/product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="app-header">
        <span className='"header-emoji'>🍅 </span>
        <h1 className="app-title">
          Vegetable Shop<span className='redux-label'>(Redux)</span>
          
        </h1>
      </header>
      <main className='app-main'>
        <section className='product-section'>
          <div className='product-grid'>
            {products.map((product)=>(
              <ProductCard key={product.id}product={product}/>
            ))}
          </div>
        </section>
        <section className='cart-section'>
          <Cart />

        </section>
      </main>
    </div>
  );
}

export default App
