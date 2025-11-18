import { BrowserRouter ,Routes, Route } from "react-router-dom";
import React from 'react'
import Navbar from "./Navbar/Navbar"

const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      {/* <Route path="" element={} /> */}
    </Routes>
  </BrowserRouter>
  )
}

export default App