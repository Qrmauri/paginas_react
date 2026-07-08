/**
 * Input
 * ------------------------------------------------------------
 * Campo de texto reutilizable con etiqueta y mensaje de error.
 * Se usa en Registro, Tareas, Frases, Gastos, etc.
 * El mensaje de error solo se muestra si la prop "error" viene
 * con texto (validación controlada desde el componente padre).
 */
function Input({ label, error, ...rest }) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <input className={`input-field ${error ? 'input-field-error' : ''}`} {...rest} />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}

export default Input;
