import { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';

import Inicio from './pages/Inicio';
import Contador from './pages/Contador';
import Registro from './pages/Registro';
import Tareas from './pages/Tareas';
import Conversor from './pages/Conversor';
import Calculadora from './pages/Calculadora';
import Cafe from './pages/Cafe';
import Buscador from './pages/Buscador';
import Frases from './pages/Frases';
import Gastos from './pages/Gastos';
import Temas from './pages/Temas';

import './styles/variables.css';
import './styles/App.css';

// Lista central de pestañas: un solo lugar para agregar/quitar ejercicios.
const TABS_LIST = [
  { id: 'inicio', label: 'Inicio', emoji: '🏠' },
  { id: 'contador', label: 'Contador', emoji: '1️⃣' },
  { id: 'registro', label: 'Registro', emoji: '2️⃣' },
  { id: 'tareas', label: 'Tareas', emoji: '3️⃣' },
  { id: 'conversor', label: 'Conversor', emoji: '4️⃣' },
  { id: 'calculadora', label: 'Calculadora', emoji: '5️⃣' },
  { id: 'cafe', label: 'Cafetería', emoji: '6️⃣' },
  { id: 'buscador', label: 'Buscador', emoji: '7️⃣' },
  { id: 'frases', label: 'Frases', emoji: '8️⃣' },
  { id: 'gastos', label: 'Gastos', emoji: '9️⃣' },
  { id: 'temas', label: 'Temas', emoji: '🔟' },
];

function App() {
  // Pestaña activa: la única fuente de verdad para saber qué página se ve.
  const [activeTab, setActiveTab] = useState('inicio');

  // Tema global de la interfaz, persistido en localStorage.
  const [tema, setTema] = useLocalStorage('tema', 'oscuro');

  // Toast "hecho a mano": guardamos mensaje, tipo y visibilidad.
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false });

  const showToast = (message, type = 'success') => {
    setToast({ message, type, visible: true });
    // Lo ocultamos automáticamente después de 2.5 segundos
    setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 2500);
  };

  // Renderiza la página según la pestaña activa (sin librería de rutas)
  const renderPagina = () => {
    switch (activeTab) {
      case 'inicio': return <Inicio />;
      case 'contador': return <Contador />;
      case 'registro': return <Registro showToast={showToast} />;
      case 'tareas': return <Tareas showToast={showToast} />;
      case 'conversor': return <Conversor />;
      case 'calculadora': return <Calculadora />;
      case 'cafe': return <Cafe showToast={showToast} />;
      case 'buscador': return <Buscador />;
      case 'frases': return <Frases showToast={showToast} />;
      case 'gastos': return <Gastos showToast={showToast} />;
      case 'temas': return <Temas tema={tema} setTema={setTema} showToast={showToast} />;
      default: return <Inicio />;
    }
  };

  return (
    <div className="app-shell" data-theme={tema}>
      <Header />
      <div className="app-body">
        <Sidebar tabsList={TABS_LIST} activeTab={activeTab} onChangeTab={setActiveTab} />
        <main className="app-content">
          {renderPagina()}
        </main>
      </div>
      <footer className="app-footer">
        Proyecto de práctica · React + useState · INACAP Analista Programador
      </footer>

      <Toast message={toast.message} type={toast.type} visible={toast.visible} />
    </div>
  );
}

export default App;
