import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import Modal from '../components/Modal';

/**
 * Ejercicio 2: Formulario de Registro
 * ------------------------------------------------------------
 * - "form" (useState) guarda los valores mientras se escriben.
 * - "errors" (useState) guarda los mensajes de validación.
 * - "usuarios" (useLocalStorage) guarda la lista ya persistida.
 * - "usuarioAEliminar" controla el modal de confirmación.
 */
function Registro({ showToast }) {
  const [usuarios, setUsuarios] = useLocalStorage('usuarios', []);
  const [form, setForm] = useState({ nombre: '', correo: '', edad: '' });
  const [errors, setErrors] = useState({});
  const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);

  const handleChange = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  };

  // Validación manual, sin librerías (Yup, Zod, etc.)
  const validar = () => {
    const nuevosErrores = {};
    if (!form.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio';

    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.correo.trim()) {
      nuevosErrores.correo = 'El correo es obligatorio';
    } else if (!correoRegex.test(form.correo)) {
      nuevosErrores.correo = 'Correo no válido';
    }

    const edadNum = Number(form.edad);
    if (!form.edad) {
      nuevosErrores.edad = 'La edad es obligatoria';
    } else if (isNaN(edadNum) || edadNum <= 0) {
      nuevosErrores.edad = 'La edad debe ser mayor a 0';
    }

    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;

    const nuevoUsuario = { id: Date.now(), ...form };
    setUsuarios((prev) => [...prev, nuevoUsuario]);
    setForm({ nombre: '', correo: '', edad: '' });
    setErrors({});
    showToast?.('Usuario registrado correctamente', 'success');
  };

  const confirmarEliminar = () => {
    setUsuarios((prev) => prev.filter((u) => u.id !== usuarioAEliminar));
    setUsuarioAEliminar(null);
    showToast?.('Usuario eliminado', 'error');
  };

  return (
    <div className="page">
      <Card title="2️⃣ Registro de usuarios">
        <form onSubmit={handleSubmit} className="form-grid">
          <Input
            label="Nombre"
            value={form.nombre}
            error={errors.nombre}
            onChange={(e) => handleChange('nombre', e.target.value)}
            placeholder="Ej: Mauricio Pérez"
          />
          <Input
            label="Correo"
            value={form.correo}
            error={errors.correo}
            onChange={(e) => handleChange('correo', e.target.value)}
            placeholder="Ej: mauricio@correo.com"
          />
          <Input
            label="Edad"
            type="number"
            value={form.edad}
            error={errors.edad}
            onChange={(e) => handleChange('edad', e.target.value)}
            placeholder="Ej: 21"
          />
          <Button type="submit" variant="primary">Registrar usuario</Button>
        </form>
      </Card>

      <Card title={`Usuarios registrados (${usuarios.length})`}>
        {usuarios.length === 0 ? (
          <p className="empty-message">Todavía no hay usuarios registrados.</p>
        ) : (
          <ul className="list">
            {usuarios.map((u) => (
              <li key={u.id} className="list-item">
                <div>
                  <strong>{u.nombre}</strong>
                  <span className="list-item-sub">{u.correo} · {u.edad} años</span>
                </div>
                <Button variant="danger" onClick={() => setUsuarioAEliminar(u.id)}>Eliminar</Button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal
        isOpen={usuarioAEliminar !== null}
        title="Eliminar usuario"
        message="¿Seguro que quieres eliminar este usuario? Esta acción no se puede deshacer."
        onConfirm={confirmarEliminar}
        onCancel={() => setUsuarioAEliminar(null)}
      />
    </div>
  );
}

export default Registro;
