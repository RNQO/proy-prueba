import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Cursos from './Cursos'
import Principal from './Principal'
import Origen from './Origen'

function App() {

  return (
    <>
      
      <Routes>
          <Route path="/" element={<Principal></Principal>}></Route>
          <Route path="/Cursos" element={<Cursos></Cursos>}></Route>
          <Route path="/Origen" element={<Origen></Origen>}></Route>
      </Routes>
    </>
  )
}

export default App
