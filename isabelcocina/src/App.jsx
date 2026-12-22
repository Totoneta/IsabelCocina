import './App.css';
import { InicioPage } from './pages/inicio/inicio'
import { MenusPage } from './pages/menus/menus'
import { SucursalesPage } from './pages/sucursales/sucursales'
import { ContactoPage } from './pages/contacto/contacto'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import { Navbar } from './componentes/navbar/navbar';

function App() {
  return (
    <BrowserRouter>

      <Navbar />
      
      <Routes>
        <Route path="/" element={<InicioPage />} />
        <Route path="/menus" element={<MenusPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/sucursalesyhorarios" element={<SucursalesPage />} />
      </Routes>


    </BrowserRouter>
  );
}

export default App;
