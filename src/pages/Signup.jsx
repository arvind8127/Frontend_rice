
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/Signup.css'

const Signup = () => {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSignup = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch("http://localhost:5000/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        alert("Signup successful!")
        navigate("/login")
      } else {
        alert(data.message || "Signup failed")
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Server error")
    }
  }

  return (
    <div className="signup-container">
      <h2>Create Account</h2>

      <form onSubmit={handleSignup}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Signup </button> 
        {/* <button><Link to="/login">Login</Link></button>  */}
      </form>

      {/* <p>
        Already have an account? <Link to="/login">Login</Link>
      </p> */}
    </div>
  )
}

export default Signup
