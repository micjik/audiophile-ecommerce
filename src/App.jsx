import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Headphones from './pages/Headphones/Headphones'
import Speaker from './pages/Speakers/Speaker'
import Earphones from './pages/Earphones/Earphones'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/home/Home'

const App = () => {
  return (
    <div>
      
      <Navbar/>
      
      <Routes>
        
        <Route path='/' element={<Home/>}/>
        <Route path='/headphones' element={<Headphones/>}/>
        <Route path='/speakers' element={<Speaker/>}/>
        <Route path='/Earphones' element={<Earphones/>}/>
      </Routes>
    
    </div>
  )
}

export default App
