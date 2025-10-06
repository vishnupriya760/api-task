import React from 'react'
import Form from './component/Form'
import Crud from './component/Crud'
import { BrowserRouter, Routes, Route } from'react-router-dom'
const App = () => {
  return (
    <div>
      <BrowserRouter>


      <Routes>
        <Route path='/form' element={<Form />}/>
        <Route path='/crud' element={<Crud />}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App