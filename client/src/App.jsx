import React from 'react'
import { Route,Routes,useLocation } from 'react-router-dom'
import { Navbar } from './component/Navbar'
import Projects from './Pages/Projects'
import AboutMe from './Pages/AboutMe'
import Contact from './Pages/Contact'
import Home from './Pages/Home'
import NotFound from './Pages/NotFound'

const validRoutes = ['/', '/projects', '/about-me', '/contact']

const App = () => {

  const {pathname} = useLocation();
  const showNavbar = validRoutes.includes(pathname)

  return (
    <div >
      {showNavbar && <Navbar/>}
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/projects' element={<Projects/>} />
        <Route path='/about-me' element={<AboutMe/>} />
        <Route path='/contact' element={<Contact />} />
        <Route path='*' element={<NotFound/> } />
      </Routes>
    </div>
  )
}

export default App