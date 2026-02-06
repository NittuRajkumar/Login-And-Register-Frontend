import React, { useState } from "react"
import "./register.css"
import axios from "axios"
import { useHistory } from "react-router-dom"
import "@fortawesome/fontawesome-free/css/all.min.css";

const Register = () => {

    const history = useHistory()

    const [ user, setUser] = useState({
        name: "",
        email:"",
        password:"",
        ConfirmPassword: ""
    })

const [showPassword, setShowPassword] = useState(false)
const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const handleChange = e => {
        const { name, value } = e.target
        setUser({
            ...user,
            [name]: value
        })
    }

    const register = () => {
        const { name, email, password, ConfirmPassword } = user
        if( name && email && password && (password === ConfirmPassword)){
            axios.post("https://login-and-register-backend-2qh6.onrender.com/register", user)
            .then( res => {
                alert(res.data.message)
                history.push("/login")
            })
        } else {
            alert("Password Not Match")
        }
        
    }

    return (
        <div className="register">
            {console.log("User", user)}
            <h1>👇Register</h1>

            {/* Name */}
<div className="input-box">
  <i className="fas fa-user"></i>
  <input
    type="text"
    name="name"
    value={user.name}
    placeholder="Your Name"
    onChange={handleChange}
  />
</div>

{/* Email */}
<div className="input-box">
  <i className="fas fa-envelope"></i>
  <input
    type="text"
    name="email"
    value={user.email}
    placeholder="Your Email"
    onChange={handleChange}
    
  />
</div>

{/* password */}
<div className="input-box">
  <i className="fas fa-lock"></i>
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    value={user.password}
    placeholder="Your Password"
    onChange={handleChange}
  />
  <span
    className="toggle-eye"
    onClick={() => setShowPassword(!showPassword)}
  >
    <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
  </span>
</div>

{/* ConfirmPassword */}
<div className="input-box">
  <i className="fas fa-lock"></i>
  <input
    type={showConfirmPassword ? "text" : "password"}
    name="ConfirmPassword"
    value={user.ConfirmPassword}
    placeholder="Confirm Password"
    onChange={handleChange}
  />
  <span
    className="toggle-eye"
    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
  >
    <i className={`fas ${showConfirmPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
  </span>
</div>           

 <div className="button" onClick={register} >Register</div>
 <div>or</div>
<div className="button" onClick={() => history.push("/login")}>Login</div>
        </div>
    )
}

export default Register

