import useLocalStorage from '../hooks/useLocalStorage';
import Card from '../components/Card';
import Button from '../components/Button';

// Colores disponibles para personalizar el contador
const COLORES = [
  { nombre: 'Índigo', valor: '#7c9eff' },
  { nombre: 'Ámbar', valor: '#f2a65a' },
  { nombre: 'Verde', valor: '#3fb950' },
  { nombre: 'Rosado', valor: '#ff6ec7' },
];

/**
 * Ejercicio 1: Contador
 * ------------------------------------------------------------
 * - useLocalStorage guarda automáticamente el valor y el color.
 * - No se permiten números negativos: si count llega a 0, el
 *   botón "Disminuir" se bloquea con Math.max().
 */
function Contador() {
  const [count, setCount] = useLocalStorage('contador', 0);
  const [color, setColor] = useLocalStorage('contador-color', COLORES[0].valor);

  const incrementar = () => setCount((prev) => prev + 1);
  const disminuir = () => setCount((prev) => Math.max(0, prev - 1)); // nunca negativo
  const reiniciar = () => setCount(0);

  return (
    <div className="page">
      <Card title="1️⃣ Contador">
        <p className="page-description">
          Contador simple. El valor nunca baja de 0 y se guarda automáticamente.
        </p>

        <div className="counter-display" style={{ color }}>
          {count}
        </div>

        <div className="button-row">
          <Button variant="ghost" onClick={disminuir} disabled={count === 0}>− Disminuir</Button>
          <Button variant="primary" onClick={incrementar}>+ Incrementar</Button>
          <Button variant="danger" onClick={reiniciar}>Reiniciar</Button>
        </div>

        <div className="color-picker">
          <span className="input-label">Color del contador:</span>
          <div className="color-options">
            {COLORES.map((c) => (
              <button
                key={c.valor}
                className={`color-dot ${color === c.valor ? 'color-dot-active' : ''}`}
                style={{ backgroundColor: c.valor }}
                title={c.nombre}
                onClick={() => setColor(c.valor)}
              />
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Contador;
