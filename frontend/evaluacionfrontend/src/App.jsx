import { useState } from 'react'
import Evaluacion from "./pages/Evaluaciones"
import Materias from "./pages/Materias"
import Profesores from "./pages/Profesores"
import Estudiantes from "./pages/Estudiantes"
//import Login from "./pages/Login";
import './App.css'

function App() {

  return (
    <>
     <Evaluacion/>,
     <Materias/>,
     <Profesores/>,
     <Estudiantes/>,
     <Login/>
    </>
  )
}

export default App;