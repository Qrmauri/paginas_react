/**
 * Button
 * ------------------------------------------------------------
 * Botón reutilizable. En vez de escribir <button className="..."/>
 * en cada ejercicio, usamos este componente y le pasamos
 * "variant" para cambiar su color según el contexto:
 *   - primary  -> acción principal (agregar, guardar)
 *   - danger   -> acción destructiva (eliminar)
 *   - ghost    -> acción secundaria (limpiar, cancelar)
 */
function Button({ children, onClick, variant = 'primary', type = 'button', disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant}`}
    >
      {children}
    </button>
  );
}

export default Button;
