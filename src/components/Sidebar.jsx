import Tabs from './Tabs';

/**
 * Sidebar
 * ------------------------------------------------------------
 * Barra lateral (en escritorio) / barra superior scrollable
 * (en celular) con la lista de pestañas del dashboard.
 *
 * Recibe:
 *  - tabsList: arreglo con la info de cada pestaña
 *  - activeTab: id de la pestaña activa (viene de useState en App.jsx)
 *  - onChangeTab: función que actualiza activeTab al hacer click
 *
 * Este componente NO tiene su propio estado: es "controlado"
 * desde App.jsx, que es la única fuente de verdad del tab activo.
 */
function Sidebar({ tabsList, activeTab, onChangeTab }) {
  return (
    <nav className="sidebar">
      {tabsList.map((tab) => (
        <Tabs
          key={tab.id}
          emoji={tab.emoji}
          label={tab.label}
          isActive={activeTab === tab.id}
          onClick={() => onChangeTab(tab.id)}
        />
      ))}
    </nav>
  );
}

export default Sidebar;
