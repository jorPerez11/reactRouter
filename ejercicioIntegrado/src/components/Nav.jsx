import React from "react";
import { Link } from "react-router";

const Nav = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">Mi Aplicación</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/">Inicio</Link>
          <Link className="nav-link" to="/informacion">Perfil</Link>
          <Link className="nav-link" to="/calculadora">Calculadora</Link>
          <Link className="nav-link" to="/todo">Tareas</Link>
          <Link className="nav-link" to="/estudiantes">Estudiantes</Link>
        </div>
      </div>
    </nav>
  );
};

export default Nav;