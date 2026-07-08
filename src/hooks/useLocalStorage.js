import { useState, useEffect } from 'react';

/**
 * useLocalStorage
 * ------------------------------------------------------------
 * Hook personalizado que se comporta EXACTAMENTE igual que
 * useState, pero además guarda y restaura el valor en el
 * LocalStorage del navegador automáticamente.
 *
 * ¿Por qué lo hicimos así?
 * En vez de repetir "leer del localStorage" y "guardar en el
 * localStorage" en cada uno de los 10 ejercicios, creamos este
 * hook UNA sola vez y lo reutilizamos en todos los componentes.
 * Esto es "no repetir código" (principio DRY).
 *
 * @param {string} key - nombre de la llave en localStorage
 * @param {*} initialValue - valor inicial si no hay nada guardado
 * @returns {[valor, setValor]} - mismo comportamiento que useState
 */
function useLocalStorage(key, initialValue) {
  // Estado inicial: intentamos leer de localStorage,
  // si no existe o falla, usamos el valor por defecto.
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch (error) {
      console.error(`Error leyendo la llave "${key}" de localStorage:`, error);
      return initialValue;
    }
  });

  // Cada vez que "value" cambia, lo volvemos a guardar en localStorage.
  // useEffect se encarga de esta sincronización automática.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error guardando la llave "${key}" en localStorage:`, error);
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
