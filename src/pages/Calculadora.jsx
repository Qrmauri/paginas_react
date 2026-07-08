import { useState } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

/**
 * Ejercicio 5: Calculadora
 * ------------------------------------------------------------
 * "numeroA" y "numeroB" son los dos operandos.
 * "resultado" y "error" se calculan al presionar cada operador.
 */
function Calculadora() {
  const [numeroA, setNumeroA] = useState('');
  const [numeroB, setNumeroB] = useState('');
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');

  const calcular = (operador) => {
    const a = Number(numeroA);
    const b = Number(numeroB);

    if (numeroA === '' || numeroB === '') {
      setError('Completa ambos números');
      setResultado(null);
      return;
    }

    let resultadoCalculado;
    switch (operador) {
      case '+':
        resultadoCalculado = a + b;
        break;
      case '-':
        resultadoCalculado = a - b;
        break;
      case '×':
        resultadoCalculado = a * b;
        break;
      case '÷':
        if (b === 0) {
          setError('No se puede dividir por cero');
          setResultado(null);
          return;
        }
        resultadoCalculado = a / b;
        break;
      default:
        return;
    }

    setError('');
    setResultado(resultadoCalculado);
  };

  const limpiar = () => {
    setNumeroA('');
    setNumeroB('');
    setResultado(null);
    setError('');
  };

  return (
    <div className="page">
      <Card title="5️⃣ Calculadora">
        <div className="converter-row">
          <Input label="Número A" type="number" value={numeroA} onChange={(e) => setNumeroA(e.target.value)} />
          <Input label="Número B" type="number" value={numeroB} onChange={(e) => setNumeroB(e.target.value)} />
        </div>

        <div className="button-row">
          <Button variant="primary" onClick={() => calcular('+')}>+</Button>
          <Button variant="primary" onClick={() => calcular('-')}>−</Button>
          <Button variant="primary" onClick={() => calcular('×')}>×</Button>
          <Button variant="primary" onClick={() => calcular('÷')}>÷</Button>
          <Button variant="ghost" onClick={limpiar}>Limpiar</Button>
        </div>

        {error && <p className="input-error">{error}</p>}
        {resultado !== null && !error && (
          <div className="counter-display">{resultado}</div>
        )}
      </Card>
    </div>
  );
}

export default Calculadora;
