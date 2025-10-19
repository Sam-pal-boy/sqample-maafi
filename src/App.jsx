import { useState } from 'react'
import './App.css'
import { Apo } from './Apo'
import { Nex } from './Nex'
import {Routes , Route} from 'react-router-dom'
import { Bhayanak } from './Bhayanak'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Apo/>}/>
      <Route path="/next-page" element={<Nex/>}/>
      <Route path='/bhayanak' element={<Bhayanak/>}/>
    </Routes>
  )
}

export default App
