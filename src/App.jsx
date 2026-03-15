
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Cards from "./components/cards"

import Signup from "./pages/Signup"
import Login from "./pages/Login"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Service from "./pages/Service"
// import Profile from "./pages/Profile"



const App = () => {
  const [user, setUser] = useState(null)

  // 🔁 Auto login on refresh
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"))
    const isLoggedIn = localStorage.getItem("isLoggedIn")

    if (storedUser && isLoggedIn) {
      setUser(storedUser)
    }
  }, [])

  // 🚪 Logout handler
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    setUser(null)
  }

  return (
   
    <BrowserRouter>
      {/* ✅ Navbar properly wired */}
      <Navbar user={user} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Cards />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        {/* <Route path="/profile" element={<Profile user={user} />} /> */}
      </Routes>

      {/* ✅ Footer must be outside Routes */}
      <Footer />
    </BrowserRouter>
  )
}

export default App
