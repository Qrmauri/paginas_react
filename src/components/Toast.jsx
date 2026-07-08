/**
 * Toast
 * ------------------------------------------------------------
 * Notificación flotante "hecha a mano" (sin librerías externas
 * como react-toastify). El estado del toast (texto, tipo y si
 * está visible) vive en App.jsx mediante useState y se comparte
 * a los ejercicios por props.
 *
 * type: 'success' | 'error' | 'info'
 */
function Toast({ message, type = 'success', visible }) {
  if (!visible || !message) return null;

  return (
    <div className={`toast toast-${type}`}>
      <span className="toast-icon">
        {type === 'success' && '✅'}
        {type === 'error' && '⚠️'}
        {type === 'info' && 'ℹ️'}
      </span>
      <span>{message}</span>
    </div>
  );
}

export default Toast;
