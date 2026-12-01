import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProductDetailsPage from './pages/ProductDetailsPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import { useProducts } from './hooks/useProducts.js'

function readStoredValue(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch (error) {
    console.error(`Não foi possível ler ${key} do armazenamento local.`, error)
    return fallback
  }
}

function App() {
  const { products, loading, error, createProduct, updateProduct, deleteProduct } =
    useProducts()
  const [cart, setCart] = useState(() => readStoredValue('casa-co-cart', []))
  const [favorites, setFavorites] = useState(() =>
    readStoredValue('casa-co-favorites', []),
  )
  const [darkMode, setDarkMode] = useState(() =>
    readStoredValue('casa-co-dark-mode', false),
  )

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    localStorage.setItem('casa-co-dark-mode', JSON.stringify(darkMode))
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('casa-co-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('casa-co-favorites', JSON.stringify(favorites))
  }, [favorites])

  function addToCart(product) {
    const price = product.price * (1 - (product.discount || 0) / 100)
    setCart((items) => [...items, { id: product.id, name: product.name, price }])
  }

  function toggleFavorite(productId) {
    setFavorites((items) =>
      items.includes(productId)
        ? items.filter((id) => id !== productId)
        : [...items, productId],
    )
  }

  const cartTotal = cart.reduce((total, item) => total + item.price, 0)

  return (
    <div className="app-shell">
      <Header
        cartCount={cart.length}
        cartTotal={cartTotal}
        darkMode={darkMode}
        favoriteCount={favorites.length}
        onToggleTheme={() => setDarkMode((enabled) => !enabled)}
      />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                products={products}
                favorites={favorites}
                onAddToCart={addToCart}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/produtos"
            element={
              <ProductsPage
                products={products}
                loading={loading}
                error={error}
                favorites={favorites}
                onAddToCart={addToCart}
                onToggleFavorite={toggleFavorite}
                onCreate={createProduct}
                onUpdate={updateProduct}
                onDelete={deleteProduct}
              />
            }
          />
          <Route
            path="/produtos/:id"
            element={
              <ProductDetailsPage
                products={products}
                loading={loading}
                onAddToCart={addToCart}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>Casa & Co.</span>
        <span>Feito para viver bem, todos os dias.</span>
      </footer>
    </div>
  )
}

export default App
