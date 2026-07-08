import { useState } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';

/**
 * Ejercicio 4: Conversor
 * ------------------------------------------------------------
 * Dos conversiones independientes, cada una con su propio
 * useState. Se recalculan "en tiempo real" en cada render,
 * sin necesidad de un botón "Convertir".
 */
function Conversor() {
  const [km, setKm] = useState('');
  const [celsius, setCelsius] = useState('');

  // Si el input está vacío devolvemos '' para no mostrar "NaN"
  const millas = km ? (Number(km) * 0.621371).toFixed(2) : '';
  const fahrenheit = celsius ? (Number(celsius) * 9 / 5 + 32).toFixed(2) : '';

  return (
    <div className="page">
      <Card title="4️⃣ Conversor de unidades">
        <div className="converter-block">
          <h4>Kilómetros ↔ Millas</h4>
          <div className="converter-row">
            <Input
              label="Kilómetros"
              type="number"
              value={km}
              onChange={(e) => setKm(e.target.value)}
              placeholder="0"
            />
            <span className="converter-arrow">=</span>
            <Input label="Millas" value={millas} readOnly placeholder="0" />
          </div>
        </div>

        <div className="converter-block">
          <h4>Celsius ↔ Fahrenheit</h4>
          <div className="converter-row">
            <Input
              label="°Celsius"
              type="number"
              value={celsius}
              onChange={(e) => setCelsius(e.target.value)}
              placeholder="0"
            />
            <span className="converter-arrow">=</span>
            <Input label="°Fahrenheit" value={fahrenheit} readOnly placeholder="0" />
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Conversor;
