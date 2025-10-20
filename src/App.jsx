import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import  Contact  from './pages/Contact'
import  Services  from './pages/Services'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route index path='/' Component={Home}/>
      <Route path='/contact' Component={Contact}/>
      <Route path='/sevices' Component={Services}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App