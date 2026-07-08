import Card from '../components/Card';

/**
 * Inicio
 * ------------------------------------------------------------
 * Pantalla de bienvenida. Muestra información general de la app
 * y revisa "en vivo" cuántas llaves del proyecto ya existen en
 * localStorage (esto NO usa useState porque es solo lectura
 * puntual al renderizar, no un dato que cambie con clicks acá).
 */
const LLAVES_PROYECTO = [
  'contador', 'usuarios', 'tareas', 'frases', 'carrito', 'gastos', 'tema',
];

function Inicio() {
  const llavesGuardadas = LLAVES_PROYECTO.filter(
    (llave) => window.localStorage.getItem(llave) !== null
  );

  return (
    <div className="page">
      <Card title="👋 Bienvenido">
        <p>
          Esta aplicación reúne <strong>10 ejercicios</strong> de React construidos
          únicamente con <code>useState</code> para el manejo de estado (sin Redux,
          Context, useReducer ni otras librerías). Cada pestaña de la izquierda es
          un mini-proyecto independiente.
        </p>
      </Card>

      <div className="stats-grid">
        <Card className="stat-card">
          <span className="stat-number">10</span>
          <span className="stat-label">Ejercicios disponibles</span>
        </Card>
        <Card className="stat-card">
          <span className="stat-number">{llavesGuardadas.length}/{LLAVES_PROYECTO.length}</span>
          <span className="stat-label">Llaves guardadas en LocalStorage</span>
        </Card>
        <Card className="stat-card">
          <span className="stat-number">100%</span>
          <span className="stat-label">Estado manejado con useState</span>
        </Card>
      </div>

      <Card title="💾 Estado del LocalStorage">
        <ul className="storage-list">
          {LLAVES_PROYECTO.map((llave) => (
            <li key={llave} className="storage-item">
              <span>{llave}</span>
              <span className={llavesGuardadas.includes(llave) ? 'badge badge-ok' : 'badge badge-empty'}>
                {llavesGuardadas.includes(llave) ? 'Guardado' : 'Vacío'}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export default Inicio;
