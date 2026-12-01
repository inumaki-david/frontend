import { Link, NavLink } from 'react-router-dom'

function Header({ cartCount, cartTotal, darkMode, favoriteCount, onToggleTheme }) {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Casa & Co., página inicial">
        <span className="brand-mark" aria-hidden="true">c.</span>
        <span>casa <b>&</b> co.</span>
      </Link>
      <nav className="main-nav" aria-label="Navegação principal">
        <NavLink to="/">Início</NavLink>
        <NavLink to="/produtos">Produtos</NavLink>
        <NavLink to="/sobre">Sobre</NavLink>
      </nav>
      <div className="header-actions">
        <span className="header-count" title="Produtos favoritos">
          <span aria-hidden="true">♡</span> {favoriteCount}
        </span>
        <button className="icon-button theme-toggle" type="button" onClick={onToggleTheme}>
          <span aria-hidden="true">{darkMode ? '☼' : '☾'}</span>
          <span className="sr-only">{darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'}</span>
        </button>
        <div className="cart-summary" aria-live="polite">
          <span aria-hidden="true">Sacola</span>
          <strong>{cartCount}</strong>
          <span className="cart-price">
            {cartTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
        </div>
      </div>
    </header>
  )
}

export default Header
