import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './Components/HomePage/HomePage'
import Authentication from './Components/Authentication/Authentication'

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/*' element = {true? <HomePage/> : <Authentication/>}/>
        
      </Routes>
    </div>
  )
}

export default App
