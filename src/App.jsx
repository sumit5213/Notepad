import { useState } from 'react'
import './App.css'
import { Routes, BrowserRouter, Route } from "react-router-dom"
import NotepadPage from './NotepadPage'
import Authentication from './Authentication'


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Authentication/>} />
        <Route path="/notepad" element={<NotepadPage/>}/>
      </Routes>

    </BrowserRouter>
  )
}

export default App
