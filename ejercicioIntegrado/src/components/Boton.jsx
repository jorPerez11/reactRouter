import React from "react";

const Boton = ({ texto, onClick, tipo = "primary", className = "" }) => (
  <button 
    onClick={onClick} 
    className={`btn btn-${tipo} ${className}`}
  >
    {texto}
  </button>
);

export default Boton;