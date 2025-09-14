import { Link } from 'react-router-dom'
import rd from './assets/rd.jpg'
import slide1 from './assets/slide1-mobile.jpg'
import './Home.css'

const Home = () => {
  return (
    <>
      <div id="header">
        <div id="menu">
          <img src={rd} alt="rd-logo" className="rd-logo" />
          <ul>
            <li>
              <Link to="/">Início</Link>
            </li>
            <li>
              <Link to="/quemsomos">Quem Somos</Link>
              <div className="dropdown">
                <Link to="/historia">Nossa História</Link>
                <Link to="/equipe">Equipe</Link>
              </div>
            </li>
            <li>
              <Link to="/servicos">Serviços</Link>
              <div className="dropdown">
                <Link to="/consultoria">Consultoria</Link>
                <Link to="/desenvolvimento">Desenvolvimento</Link>
                <Link to="/suporte">Suporte</Link>
              </div>
            </li>
            <li>
              <Link to="/contato">Contato</Link>
            </li>
          </ul>
          <Link to="/entrar">
            <button className="btn-entrar">Entrar</button>
          </Link>
        </div>
      </div>

      <div id="part2">
        <div id="textprinc">
          <h1>Bem-vindo ao RD´s</h1>
          <p>Transformamos tecnologia em crescimento real para sua empresa.</p>
        </div>
        <Link to="/contrate">
          <button className="btn-contrate">Contrate</button>
        </Link>
      </div>
    </>
  );
}

export default Home