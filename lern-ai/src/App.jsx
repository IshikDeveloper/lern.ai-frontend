import React from 'react'
import MUIThemeDemo from './AmazingUI/AmazingUI'
import { BrowserRouter, Route, Routes } from 'react-router';
import Login from './pages/Login';
import { ThemeProvider } from './contexts/ThemeContext';
import Signup from './pages/Signup';
import Hero from './pages/Hero';
import Home from './pages/Home';


const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/demo" element={<MUIThemeDemo />} />
          <Route path="/home" element={<Home/>}/>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App