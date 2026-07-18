import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { Clientes } from './pages/Clientes'
import { Comercial } from './pages/Comercial'
import { Implantacao } from './pages/Implantacao'
import { Departamentos } from './pages/Departamentos'
import { Tarefas } from './pages/Tarefas'
import { PortalCliente } from './pages/PortalCliente'
import { PortalFuncionario } from './pages/PortalFuncionario'
import { Financeiro } from './pages/Financeiro'
import { Gestao } from './pages/Gestao'
import { CentralInteligencia } from './pages/CentralInteligencia'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/comercial" element={<Comercial />} />
          <Route path="/implantacao" element={<Implantacao />} />
          <Route path="/departamentos" element={<Departamentos />} />
          <Route path="/tarefas" element={<Tarefas />} />
          <Route path="/portal-cliente" element={<PortalCliente />} />
          <Route path="/portal-funcionario" element={<PortalFuncionario />} />
          <Route path="/financeiro" element={<Financeiro />} />
          <Route path="/gestao" element={<Gestao />} />
          <Route path="/central-inteligencia" element={<CentralInteligencia />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
