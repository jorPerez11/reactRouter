import React from 'react';
import { useState } from 'react';
import InputText from '../components/InputText';

const Calculadora = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const calcular = (operacion) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    if (isNaN(n1) || isNaN(n2)) return alert("Ingresa números válidos");

    if (operacion === '+') setResultado(n1 + n2);
    if (operacion === '-') setResultado(n1 - n2);
    if (operacion === '*') setResultado(n1 * n2);
    if (operacion === '/') setResultado(n2 !== 0 ? n1 / n2 : "Error (Div 0)");
  };

  const limpiar = () => {
    setNum1(""); setNum2(""); setResultado(null);
  };

  return (
    <div className="card p-4 mx-auto shadow" style={{ maxWidth: '400px' }}>
      <h2 className="text-center mb-4">Calculadora</h2>
      <InputText label="Número 1" type="number" value={num1} onChange={(e) => setNum1(e.target.value)} />
      <InputText label="Número 2" type="number" value={num2} onChange={(e) => setNum2(e.target.value)} />
      <div className="d-flex flex-wrap gap-2 justify-content-center mb-3">
        <button onClick={() => calcular('+')} className="btn btn-success">+</button>
        <button onClick={() => calcular('-')} className="btn btn-success">-</button>
        <button onClick={() => calcular('*')} className="btn btn-success">*</button>
        <button onClick={() => calcular('/')} className="btn btn-success">/</button>
        <button onClick={limpiar} className="btn btn-danger w-100 mt-2">Limpiar</button>
      </div>
      {resultado !== null && <h3 className="text-center mt-3">Resultado: {resultado}</h3>}
    </div>
  );
};
export default Calculadora;