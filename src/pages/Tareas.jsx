import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import Modal from '../components/Modal';

/**
 * Ejercicio 3: Lista de tareas
 * ------------------------------------------------------------
 * Cada tarea es un objeto { id, texto, completada }.
 * "tareas" vive en localStorage; "nuevaTarea" es solo el texto
 * del input mientras se escribe (no necesita persistirse).
 */
function Tareas({ showToast }) {
  const [tareas, setTareas] = useLocalStorage('tareas', []);
  const [nuevaTarea, setNuevaTarea] = useState('');
  const [tareaAEliminar, setTareaAEliminar] = useState(null);

  const agregarTarea = (e) => {
    e.preventDefault();
    const texto = nuevaTarea.trim();
    if (!texto) return;

    setTareas((prev) => [...prev, { id: Date.now(), texto, completada: false }]);
    setNuevaTarea('');
  };

  const alternarCompletada = (id) => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );
  };

  const confirmarEliminar = () => {
    setTareas((prev) => prev.filter((t) => t.id !== tareaAEliminar));
    setTareaAEliminar(null);
    showToast?.('Tarea eliminada', 'error');
  };

  const total = tareas.length;
  const completadas = tareas.filter((t) => t.completada).length;
  const pendientes = total - completadas;

  return (
    <div className="page">
      <Card title="3️⃣ Lista de tareas">
        <form onSubmit={agregarTarea} className="inline-form">
          <Input
            value={nuevaTarea}
            onChange={(e) => setNuevaTarea(e.target.value)}
            placeholder="Ej: Terminar laboratorio de RH134"
          />
          <Button type="submit" variant="primary">Agregar</Button>
        </form>

        <div className="stats-grid stats-grid-compact">
          <Card className="stat-card"><span className="stat-number">{total}</span><span className="stat-label">Total</span></Card>
          <Card className="stat-card"><span className="stat-number">{completadas}</span><span className="stat-label">Completadas</span></Card>
          <Card className="stat-card"><span className="stat-number">{pendientes}</span><span className="stat-label">Pendientes</span></Card>
        </div>

        {tareas.length === 0 ? (
          <p className="empty-message">No hay tareas todavía. ¡Agrega la primera!</p>
        ) : (
          <ul className="list">
            {tareas.map((t) => (
              <li key={t.id} className="list-item">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={t.completada}
                    onChange={() => alternarCompletada(t.id)}
                  />
                  <span className={t.completada ? 'task-text task-done' : 'task-text'}>
                    {t.texto}
                  </span>
                </label>
                <Button variant="danger" onClick={() => setTareaAEliminar(t.id)}>Eliminar</Button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal
        isOpen={tareaAEliminar !== null}
        title="Eliminar tarea"
        message="¿Quieres eliminar esta tarea de la lista?"
        onConfirm={confirmarEliminar}
        onCancel={() => setTareaAEliminar(null)}
      />
    </div>
  );
}

export default Tareas;
