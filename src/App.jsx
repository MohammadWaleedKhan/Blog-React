import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import CreateBlogPage from './Pages/CreateBlogPage'
import BlogDetailPage from './Pages/BlogDetailPage'
import Error404 from './Pages/Error404'
import Signup from './Pages/Signup'
import LoginPage from './Pages/LoginPage'

function App() {

  return (
      <BrowserRouter>
    <div className="App">
      <Navbar />
      <div className="content">
       <Routes>
         <Route path='/' element={<Home/>} />
         <Route path='/CreateBlogPage' element={<CreateBlogPage/>} />
         <Route path='/BlogDetailPage/:id' element={<BlogDetailPage/>} />
         <Route path='*' element={<Error404/>} />
         <Route path='/Signup' element={<Signup/>} />
         <Route path='/LoginPage' element={<LoginPage/>} />
        </Routes>
      </div>
    </div>
      </BrowserRouter>
    
  )
}

export default App
