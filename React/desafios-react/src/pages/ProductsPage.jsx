import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import ProductForm from '../components/ProductForm.jsx'

const categories = ['Todas', 'Eletrônicos', 'Roupas', 'Acessórios', 'Casa']

function ProductsPage({
  products,
  loading,
  error,
  favorites,
  onAddToCart,
  onToggleFavorite,
  onCreate,
  onUpdate,
  onDelete,
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todas')
  const [sortBy, setSortBy] = useState('featured')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [notice, setNotice] = useState('')

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesName = product.name.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))
      const matchesCategory = category === 'Todas' || product.category === category
      const matchesFavorite = !favoritesOnly || favorites.includes(product.id)
      return matchesName && matchesCategory && matchesFavorite
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'pt-BR')
      return Number(b.featured) - Number(a.featured)
    })
  }, [products, query, category, sortBy, favoritesOnly, favorites])

  async function saveProduct(product) {
    if (editingProduct) await onUpdate(editingProduct.id, product)
    else await onCreate(product)
    setNotice(editingProduct ? 'Produto atualizado com sucesso.' : 'Produto cadastrado com sucesso.')
    setEditingProduct(null)
  }

  async function removeProduct(product) {
    if (!window.confirm(`Remover "${product.name}" do catálogo?`)) return
    try {
      await onDelete(product.id)
      if (editingProduct?.id === product.id) setEditingProduct(null)
      setNotice('Produto removido do catálogo.')
    } catch (deleteError) {
      setNotice(deleteError.message)
    }
  }

  return (
    <div className="page-container products-page">
      <div className="page-intro">
        <p className="eyebrow">O que combina com você</p>
        <h1>Nosso <em>catálogo.</em></h1>
        <p>Objetos, acessórios e ideias para tornar cada dia mais especial.</p>
      </div>

      <ProductForm
        editingProduct={editingProduct}
        onCancel={() => setEditingProduct(null)}
        onSave={saveProduct}
      />

      <section className="catalog-section" aria-labelledby="catalog-heading">
        <div className="catalog-heading">
          <div>
            <p className="eyebrow">Feito para encontrar</p>
            <h2 id="catalog-heading">Explore a coleção <span className="product-count">{products.length}</span></h2>
          </div>
          <label className="search-field">
            <span className="sr-only">Buscar produtos pelo nome</span>
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar produto..." />
          </label>
        </div>
        <div className="catalog-controls">
          <div className="category-tabs" aria-label="Filtrar por categoria">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? 'category-tab is-active' : 'category-tab'}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
            <button
              className={favoritesOnly ? 'category-tab is-active' : 'category-tab'}
              type="button"
              onClick={() => setFavoritesOnly((enabled) => !enabled)}
              aria-pressed={favoritesOnly}
            >
              ♡ Favoritos
            </button>
          </div>
          <label className="sort-control">
            <span>Ordenar:</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="featured">Destaques</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="name">Nome</option>
            </select>
          </label>
        </div>
        {error && <p className="notice notice-error" role="alert">Não foi possível atualizar o catálogo pela API: {error}. {products.length > 0 ? 'Exibindo os dados salvos neste navegador.' : 'Verifique se a API está em execução.'}</p>}
        {notice && <p className="notice" role="status">{notice}</p>}
        {loading && products.length === 0 ? (
          <p className="state-message" role="status">Carregando produtos...</p>
        ) : visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <div className="managed-product" key={product.id}>
                <ProductCard
                  product={product}
                  favorite={favorites.includes(product.id)}
                  onAddToCart={onAddToCart}
                  onToggleFavorite={onToggleFavorite}
                />
                <div className="management-actions">
                  <button type="button" onClick={() => { setEditingProduct(product); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Editar</button>
                  <button type="button" onClick={() => removeProduct(product)}>Excluir</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true">⌕</span>
            <h3>Nenhum produto por aqui</h3>
            <p>Tente mudar a busca ou escolher outra categoria.</p>
            <button className="text-button" type="button" onClick={() => { setQuery(''); setCategory('Todas'); setFavoritesOnly(false) }}>Limpar filtros</button>
          </div>
        )}
      </section>
    </div>
  )
}

export default ProductsPage
