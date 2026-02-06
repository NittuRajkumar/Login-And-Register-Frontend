import React, {useState} from "react"
import "./login.css"
import axios from "axios"
import { useHistory } from "react-router-dom"

const Login = ({ setLoginUser}) => {

    const history = useHistory()

    const [ user, setUser] = useState({
        email:"",
        password:""
    })
const [showPassword, setShowPassword] = useState(false)

    const handleChange = e => {
        const { name, value } = e.target
        setUser({
            ...user,
            [name]: value
        })
    }

    const login = () => {
        axios.post("https://login-and-register-backend-2qh6.onrender.com/login", user)
  .then(res => {
    alert(res.data.message);
    setLoginUser(res.data.user);   
    history.push("/");
  });

    }

    return (
        <div className="login">
            <h1>👇Login</h1>

            {/* Email */}
  <div className="input-box">
  <i className="fas fa-envelope"></i>
  <input
    type="text"
    name="email"
    value={user.email}
    placeholder="Your Email"
    onChange={handleChange}
    autoComplete="new-email"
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
    autoComplete="new-password"
  />
  <span
    className="toggle-eye"
    onClick={() => setShowPassword(!showPassword)}
  >
    <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
  </span>
</div>
            <div className="button" onClick={login}>Login</div>
            <div>or</div>
            <div className="button" onClick={() => history.push("/register")}>Register</div>
        </div>
    )
}

export default Login

