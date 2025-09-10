import React from 'react'
import './Login.css'

export default function Login() {
  return (
    <div>
      <div className="login-container">
      <div className="login-box">
        <h2>Login account</h2>
        <form>
          <div className="form-group">
            <label>Your email</label>
            <input type="email" placeholder="name@company.com" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="********" />
          </div>

          <button type="submit" className="btn-login">
            Login an account
          </button>
        </form>
        <p className="register-text">
          Already have an account? <a href="/register">Register here</a>
        </p>
      </div>
    </div>
    </div>
  )
}