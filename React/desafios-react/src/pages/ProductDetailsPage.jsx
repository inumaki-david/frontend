import { Link, useParams } from 'react-router-dom'

function ProductDetailsPage({ products, loading, onAddToCart, favorites, onToggleFavorite }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)

  if (loading && !product) return <p className="state-message page-container">Carregando produto...</p>
  if (!product) {
    return (
      <section className="empty-state page-container">
        <h1>Produto não encontrado</h1>
        <Link className="button button-dark" to="/produtos">Voltar ao catálogo</Link>
      </section>
    )
  }

  const finalPrice = product.price * (1 - (product.discount || 0) / 100)
  const favorite = favorites.includes(product.id)

  return (
    <section className="details-page page-container">
      <Link className="back-link" to="/produtos">← Voltar ao catálogo</Link>
      <div className="details-layout">
        <div className="details-image"><img src={product.image} alt={product.name} /></div>
        <div className="details-copy">
          <p className="eyebrow">{product.category}{product.featured ? ' · Destaque' : ''}</p>
          <h1>{product.name}</h1>
          <p className="details-description">{product.description}</p>
          <div className="details-price">
            {product.discount > 0 && <span className="old-price">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>}
            <strong>{finalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>
          </div>
          <p className={product.inStock ? 'stock-message' : 'stock-message is-unavailable'}>
            {product.inStock ? 'Disponível para envio' : 'Produto fora de estoque'}
          </p>
          <div className="details-actions">
            <button className="button button-dark" type="button" disabled={!product.inStock} onClick={() => onAddToCart(product)}>Adicionar à sacola</button>
            <button className="button button-outline" type="button" onClick={() => onToggleFavorite(product.id)} aria-pressed={favorite}>{favorite ? '♥ Salvo' : '♡ Favoritar'}</button>
          </div>
          <p className="details-footnote">Pagamento seguro · Envio cuidadoso · Feito para durar</p>
        </div>
      </div>
    </section>
  )
}

export default ProductDetailsPage
