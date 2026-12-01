import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="empty-state page-container">
      <p className="eyebrow">Erro 404</p>
      <h1>Este cantinho não existe.</h1>
      <p>Mas ainda há muita coisa boa para descobrir.</p>
      <Link className="button button-dark" to="/">Voltar ao início</Link>
    </section>
  )
}

export default NotFoundPage
