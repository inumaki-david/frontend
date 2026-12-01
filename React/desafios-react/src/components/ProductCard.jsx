import { Link } from 'react-router-dom'

function ProductCard({ product, favorite, onAddToCart, onToggleFavorite }) {
  const finalPrice = product.price * (1 - (product.discount || 0) / 100)

  return (
    <article className={`product-card${product.featured ? ' is-featured' : ''}${!product.inStock ? ' is-sold-out' : ''}`}>
      <div className="product-image-wrap">
        <Link to={`/produtos/${product.id}`} aria-label={`Ver detalhes de ${product.name}`}>
          <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        </Link>
        <div className="product-badges">
          {product.featured && <span className="badge badge-featured">Destaque</span>}
          {product.onSale && <span className="badge badge-sale">-{product.discount}%</span>}
          {!product.inStock && <span className="badge badge-stock">Esgotado</span>}
        </div>
        <button
          className={`favorite-button${favorite ? ' is-favorite' : ''}`}
          type="button"
          onClick={() => onToggleFavorite?.(product.id)}
          aria-label={favorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
          aria-pressed={favorite}
        >
          {favorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          {product.featured && <span className="tiny-star" aria-label="Produto em destaque">✳</span>}
        </div>
        <h3><Link to={`/produtos/${product.id}`}>{product.name}</Link></h3>
        <p className="product-description">{product.description}</p>
        <div className="product-buy-row">
          <div className="price-stack">
            {product.discount > 0 && (
              <span className="old-price">
                {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            )}
            <strong>
              {finalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </strong>
          </div>
          <button
            className="add-button"
            type="button"
            disabled={!product.inStock}
            onClick={() => onAddToCart?.(product)}
          >
            {product.inStock ? 'Adicionar +' : 'Indisponível'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
