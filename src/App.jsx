import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Home'
import QuemSomos from './QuemSomos'
import Servicos from './Servicos'
import Contato from './Contatos'
import Entrar from './Entrar'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/quemsomos" element={<QuemSomos />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/entrar" element={<Entrar />} />
      </Routes>
    </Router>
  );
}

export default App