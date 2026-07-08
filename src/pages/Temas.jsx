import Card from '../components/Card';

const TEMAS = [
  { id: 'oscuro', nombre: 'Oscuro', emoji: '🌙' },
  { id: 'claro', nombre: 'Claro', emoji: '☀️' },
  { id: 'colorido', nombre: 'Colorido', emoji: '🎨' },
];

/**
 * Ejercicio 10: Selector de tema
 * ------------------------------------------------------------
 * El estado "tema" en realidad vive en App.jsx (useLocalStorage),
 * porque necesita afectar TODA la interfaz, no solo esta página.
 * Aquí solo lo recibimos por props y lo mostramos/actualizamos.
 */
function Temas({ tema, setTema, showToast }) {
  const cambiarTema = (id) => {
    setTema(id);
    showToast?.(`Tema cambiado a ${id}`, 'info');
  };

  return (
    <div className="page">
      <Card title="🔟 Selector de tema">
        <p className="page-description">
          Elige un tema para toda la aplicación. Se guarda en LocalStorage y se
          restaura automáticamente al recargar la página.
        </p>

        <div className="theme-options">
          {TEMAS.map((t) => (
            <button
              key={t.id}
              className={`theme-card ${tema === t.id ? 'theme-card-active' : ''}`}
              onClick={() => cambiarTema(t.id)}
            >
              <span className="theme-emoji">{t.emoji}</span>
              <span>{t.nombre}</span>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default Temas;
