import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'

function HomePage({ products, favorites, onAddToCart, onToggleFavorite }) {
  const featuredProducts = [
    ...products.filter((product) => product.featured),
    ...products.filter((product) => !product.featured),
  ].slice(0, 3)

  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Pequenos detalhes, grandes momentos</p>
          <h1>Um jeito mais leve<br />de <em>viver bem.</em></h1>
          <p className="hero-description">
            Curadoria de peças bonitas e funcionais para acompanhar você em todos os dias.
          </p>
          <Link className="button button-dark" to="/produtos">Descubra a coleção <span aria-hidden="true">↗</span></Link>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true"><i>J</i><i>M</i><i>A</i></span>
            <span>Escolhas queridas por <strong>2.400+</strong> pessoas</span>
          </div>
        </div>
        <div className="hero-art">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=90"
            alt="Sala iluminada com decoração aconchegante e natural"
          />
          <div className="hero-sticker"><span>feito para</span><strong>sentir<br />bem.</strong><span>desde sempre</span></div>
          <span className="hero-image-caption">coleção calma · 2026</span>
        </div>
      </section>

      <section className="benefit-strip" aria-label="Vantagens da loja">
        <div><span aria-hidden="true">✳</span><strong>Curadoria com intenção</strong><small>Escolhas que fazem sentido</small></div>
        <div><span aria-hidden="true">↗</span><strong>Envio para todo o Brasil</strong><small>Frete grátis acima de R$ 299</small></div>
        <div><span aria-hidden="true">♡</span><strong>Feito para durar</strong><small>Qualidade em cada detalhe</small></div>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <div><p className="eyebrow">Do nosso jeito para o seu</p><h2>Peças que amamos</h2></div>
          <Link className="text-link" to="/produtos">Ver todos os produtos <span aria-hidden="true">↗</span></Link>
        </div>
        {featuredProducts.length ? (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                favorite={favorites.includes(product.id)}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        ) : (
          <p className="empty-note">Estamos preparando as próximas escolhas especiais.</p>
        )}
      </section>
      <section className="quote-banner">
        <p>“A casa é onde o cotidiano ganha um pouco mais de encanto.”</p>
        <span>— manifesto casa & co.</span>
      </section>
    </>
  )
}

export default HomePage
