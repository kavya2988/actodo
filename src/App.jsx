import { useState } from 'react'
import Header from './components/Header'
import Card from './components/Card'
import TodoContainer from './components/TodoContainer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './components/pages/Login'
import Signup from './components/pages/Signup'
import Landing from './components/pages/Landing'


function App()
{
   const [users,setUsers]=useState(
      [
          {
              username:"kavya",
              password:"123"
          },
          {
              username:"dhanu",
              password:"1302"
  
          }
      ]
  )
  return(
    <div>

      <BrowserRouter>
      
      <Routes>
      <Route path='/' element={<Login users={users} setUsers={setUsers}/>}></Route>
      <Route path='/signup' element={<Signup users={users} setUsers={setUsers}/>}></Route>
      <Route path='/landing' element={<Landing/>}></Route>
      </Routes>
   
    </BrowserRouter>
 </div>
 
  ) 
}

export default App
