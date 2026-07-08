/**
 * Tabs (TabButton)
 * ------------------------------------------------------------
 * Representa UNA pestaña individual dentro del Sidebar.
 * Sidebar.jsx recorre el arreglo de pestañas con .map() y
 * renderiza un <Tabs /> por cada una, pasándole si está activa
 * o no según el estado "activeTab" que vive en App.jsx.
 */
function Tabs({ emoji, label, isActive, onClick }) {
  return (
    <button
      className={`tab-button ${isActive ? 'tab-button-active' : ''}`}
      onClick={onClick}
    >
      <span className="tab-emoji">{emoji}</span>
      <span className="tab-label">{label}</span>
    </button>
  );
}

export default Tabs;
