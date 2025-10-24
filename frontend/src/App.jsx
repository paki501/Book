import { useState } from 'react'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import CreateBooks from './pages/CreateBooks'
import DeleteBook from './pages/DeleteBook'
import ShowBooks from './pages/ShowBooks'
import Home from './pages/Home'
import EditBook from './pages/EditBook'
import Spinner from './components/Spinner'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/books/create' element={<CreateBooks/>}></Route>
      <Route path='/books/details/:id' element={<ShowBooks/>}></Route>
      <Route path='/books/edit/:id' element={<EditBook/>}></Route>
      <Route path='/books/delete/:id' element={<DeleteBook/>}></Route>
    </Routes>
    
    
      
    </>
  )
}

export default App
