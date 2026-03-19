import { BrowserRouter, Routes, Route } from "react-router";
import 'bootstrap/dist/css/bootstrap.min.css';

// Importamos el Navegador
import Nav from './components/Nav';

// Importamos las Páginas
import Home from './pages/Home';
import InfoCard from './pages/InfoCard'; // Ejercicio 2
import Calculadora from './pages/Calculadora'; // Ejercicio 3
import TodoList from './pages/TodoList'; // Ejercicio Todo List
import RegistroEstudiantes from './pages/RegistroEstudiantes'; // Ejercicio Estudiantes

function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />

        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/informacion" element={<InfoCard />} />
            <Route path="/calculadora" element={<Calculadora />} />
            <Route path="/todo" element={<TodoList />} />
            <Route path="/estudiantes" element={<RegistroEstudiantes />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
