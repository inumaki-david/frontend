import { Link } from 'react-router-dom'

function AboutPage() {
  return (
    <section className="about-page page-container">
      <p className="eyebrow">Nossa maneira de fazer</p>
      <h1>Menos excesso.<br /><em>Mais significado.</em></h1>
      <p className="about-lead">
        A Casa & Co. nasceu da ideia de que o cotidiano merece objetos escolhidos com cuidado:
        bonitos, úteis e prontos para fazer parte da sua história.
      </p>
      <div className="about-values">
        <article><span>01</span><h2>Escolha consciente</h2><p>Priorizamos qualidade, materiais agradáveis e produtos que acompanham você por muito tempo.</p></article>
        <article><span>02</span><h2>Beleza possível</h2><p>Design simples e atemporal, pensado para combinar com a vida real e com diferentes estilos.</p></article>
        <article><span>03</span><h2>Cuidado em cada envio</h2><p>Da curadoria até a entrega, cada detalhe importa para que sua experiência seja leve.</p></article>
      </div>
      <Link className="button button-dark" to="/produtos">Conheça a coleção <span aria-hidden="true">↗</span></Link>
    </section>
  )
}

export default AboutPage
