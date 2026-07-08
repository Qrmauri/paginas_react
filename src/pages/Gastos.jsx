import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import Modal from '../components/Modal';

/**
 * Ejercicio 9: Control de gastos
 * ------------------------------------------------------------
 * Cada gasto es { id, descripcion, monto }.
 */
function Gastos({ showToast }) {
  const [gastos, setGastos] = useLocalStorage('gastos', []);
  const [descripcion, setDescripcion] = useState('');
  const [monto, setMonto] = useState('');
  const [error, setError] = useState('');
  const [gastoAEliminar, setGastoAEliminar] = useState(null);

  const agregarGasto = (e) => {
    e.preventDefault();

    if (!descripcion.trim() || !monto) {
      setError('Completa descripción y monto');
      return;
    }
    if (Number(monto) <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    setGastos((prev) => [...prev, { id: Date.now(), descripcion, monto: Number(monto) }]);
    setDescripcion('');
    setMonto('');
    setError('');
  };

  const confirmarEliminar = () => {
    setGastos((prev) => prev.filter((g) => g.id !== gastoAEliminar));
    setGastoAEliminar(null);
    showToast?.('Gasto eliminado', 'error');
  };

  const total = gastos.reduce((acc, g) => acc + g.monto, 0);

  return (
    <div className="page">
      <Card title="9️⃣ Control de gastos">
        <form onSubmit={agregarGasto} className="form-grid">
          <Input
            label="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Ej: Colación"
          />
          <Input
            label="Monto (CLP)"
            type="number"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            placeholder="Ej: 3000"
          />
          {error && <span className="input-error">{error}</span>}
          <Button type="submit" variant="primary">Agregar gasto</Button>
        </form>
      </Card>

      <Card title={`Gastos registrados (${gastos.length})`}>
        {gastos.length === 0 ? (
          <p className="empty-message">No hay gastos registrados.</p>
        ) : (
          <ul className="list">
            {gastos.map((g) => (
              <li key={g.id} className="list-item">
                <span>{g.descripcion} — ${g.monto.toLocaleString('es-CL')}</span>
                <Button variant="danger" onClick={() => setGastoAEliminar(g.id)}>Eliminar</Button>
              </li>
            ))}
          </ul>
        )}
        <div className="cart-total">Total gastado: <strong>${total.toLocaleString('es-CL')}</strong></div>
      </Card>

      <Modal
        isOpen={gastoAEliminar !== null}
        title="Eliminar gasto"
        message="¿Quieres eliminar este gasto del registro?"
        onConfirm={confirmarEliminar}
        onCancel={() => setGastoAEliminar(null)}
      />
    </div>
  );
}

export default Gastos;
