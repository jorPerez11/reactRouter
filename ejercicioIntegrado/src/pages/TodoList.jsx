import React from 'react';
import { useState } from 'react';
import Boton from '../components/Boton';

const TodoList = () => {
  const [tarea, setTarea] = useState("");
  const [lista, setLista] = useState([]);

  const agregarTarea = () => {
    if (!tarea.trim()) return;
    setLista([...lista, { id: Date.now(), texto: tarea, completada: false }]);
    setTarea("");
  };

  const eliminarTarea = (id) => {
    setLista(lista.filter(t => t.id !== id));
  };

  const finalizarTarea = (id) => {
    setLista(lista.map(t => 
      t.id === id ? { ...t, completada: !t.completada } : t
    ));
  };

  return (
    <div className="container mt-4 text-center">
      <h2>TODO: Administrador de Tareas</h2>
      <div className="input-group mb-3 shadow-sm">
        <input 
          type="text" 
          className="form-control" 
          placeholder="Ingrese tarea"
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
        />
        <Boton texto="Agregar tarea" onClick={agregarTarea} className="px-4" />
      </div>

      <h3 className="mt-4">Lista de tareas:</h3>
      <div className="list-group shadow-sm">
        {lista.map((t) => (
          <div key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span style={{ textDecoration: t.completada ? 'line-through' : 'none' }}>
              {t.texto}
            </span>
            <div>
              <Boton 
                texto={t.completada ? "Deshacer" : "Finalizar"} 
                tipo="success" 
                onClick={() => finalizarTarea(t.id)} 
                className="btn-sm me-2" 
              />
              <Boton 
                texto="Eliminar" 
                tipo="danger" 
                onClick={() => eliminarTarea(t.id)} 
                className="btn-sm" 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;