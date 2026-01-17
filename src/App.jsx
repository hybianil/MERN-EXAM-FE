import React from 'react'
import { Route, Routes } from 'react-router-dom'
import User from './pages/User'
import Create from './pages/Create'
import Browse from './pages/browse'
Browse


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<User/>} ></Route>
        <Route path='/create' element={<Create/>} ></Route>
        <Route path='/update' element={<Browse/>} ></Route>
      </Routes>
    </>
  )
}

export default App